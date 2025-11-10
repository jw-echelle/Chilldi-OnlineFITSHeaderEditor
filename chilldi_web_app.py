import io
import os
import sys
import signal
# import atexit
import numpy as np
import uuid
import datetime
from flask import Flask, request, jsonify, send_file, render_template, session, redirect, url_for, abort
from flask_session import Session
from cachelib.file import FileSystemCache

# import werkzeug
from werkzeug.utils import secure_filename
from astropy.io import fits
from collections import defaultdict

__online_mode__ = False
__excessive_logging_ = False

if( "--online-mode" in sys.argv):
	__online_mode__ = True

__server_debug_mode__ = not(__online_mode__)


TMP_UPLOAD_DIR = os.path.abspath("tmp")
FLASK_SESSION_DIR = os.path.abspath("flask_sessions")
SERVER_UPLOAD_DIR = os.path.abspath("saved_to_server")
os.makedirs(TMP_UPLOAD_DIR, exist_ok=True)
os.makedirs(FLASK_SESSION_DIR, exist_ok=True)
os.makedirs(SERVER_UPLOAD_DIR, exist_ok=True)
MAX_FILENAME_LENGTH = 127
MAX_FILESIZE_MB = 256 * 1024 * 1024  # 256 MB
MAX_FILE_AGE_LIMIT = datetime.timedelta(seconds=3600)
MAX_SESSION_LIFETIME = datetime.timedelta(seconds=3600)


# Setup
webapp = Flask(__name__)

# Secret key required for using sessions. Use an env var in production.
webapp.config.update(

	# SESSION_TYPE="filesystem",
	# SESSION_FILE_DIR=FLASK_SESSION_DIR,
	SESSION_TYPE="cachelib",
	SESSION_SERIALIZATION_FORMAT = "json",
	SESSION_CACHELIB = FileSystemCache(threshold=500, cache_dir=FLASK_SESSION_DIR),
	SECRET_KEY="YOURSECRETKEY",
	SESSION_PERMANENT=False, # Session expires when browser closes
	# PERMANENT_SESSION_LIFETIME=timedelta(minutes=60),  # Expire after 60 minutes of inactivity
	SESSION_USE_SIGNER=True,
	SESSION_COOKIE_HTTPONLY=True,
	SESSION_COOKIE_SECURE=False,  # Set to True if using HTTPS
	SESSION_COOKIE_SAMESITE="Lax",

)

if(__online_mode__):
	webapp.config.update(
		SESSION_COOKIE_SECURE=True,  # Set to True if using HTTPS
		SESSION_COOKIE_DOMAIN="yourdomain.com"
	)

# Use server-side sessions
if not os.path.exists(FLASK_SESSION_DIR):
	os.makedirs(FLASK_SESSION_DIR)
Session(webapp)

##############################
# https://stackoverflow.com/questions/287871/how-do-i-print-colored-text-to-the-terminal
# Check also module: colorama
class ShellColors:
	NOCOLOR = ""
	HEADER = "\033[95m"
	OKBLUE = "\033[94m"
	OKCYAN = "\033[96m"
	OKGREEN = "\033[92m"
	WARNING = "\033[93m"
	FAIL = "\033[91m"
	ENDC = "\033[0m"
	BOLD = "\033[1m"
	BOLD_PURPLE = "\033[1;95m"
	BOLD_RESET = "\033[22m"
	UNDERLINE = "\033[4m"
##############################

################################
# Cleanup task for uwsgi timer #
################################

def hourly_cleanup(signum = None):
	
	try:
		now = datetime.datetime.now()

		for filename in os.listdir(TMP_UPLOAD_DIR):
			filepath = os.path.join(TMP_UPLOAD_DIR, filename)

			if os.path.isfile(filepath):
				creation_time = datetime.datetime.fromtimestamp(os.path.getctime(filepath))
				age = now - creation_time

				if( age >= MAX_FILE_AGE_LIMIT):
					os.remove(filepath)
					# webapp.logger.info(f"File {filepath} deleted. EOL.")
					print(ShellColors.OKGREEN + f"[{ now }][{__name__}] File {filepath} deleted. EOL." + ShellColors.ENDC)

	except Exception as e:
		# webapp.logger.error("Failed to clean up old files: " + e)
		print(ShellColors.FAIL + f"[{ now }][{__name__}] Failed to clean up old files: " + str(e) + ShellColors.ENDC)

def timeout_cleanup(client_id: str = ""):
	try:
		now = datetime.datetime.now()

		filename = client_id+".npy"

		filepath = os.path.join(TMP_UPLOAD_DIR, filename)
		if os.path.isfile(filepath):
			creation_time = datetime.datetime.fromtimestamp(os.path.getctime(filepath))
			age = now - creation_time

			if( age >= MAX_FILE_AGE_LIMIT):
				os.remove(filepath)
				print(ShellColors.OKGREEN + f"[{ now }][{__name__}] File {filepath} deleted. EOL." + ShellColors.ENDC)
		
	except Exception as e:
		print(ShellColors.FAIL + f"[{ now }][{__name__}] Failed to clean up old files: " + str(e) + ShellColors.ENDC)

def session_dir_clean_up():

	for filename in os.listdir(FLASK_SESSION_DIR):
		filepath = os.path.join(FLASK_SESSION_DIR, filename)
		try:
			os.remove(filepath)
		except:
			pass

def handle_exit(signal, frame):
	print(ShellColors.WARNING + f"[{ datetime.datetime.now() }][{__name__}] Received Signal Number: {signal}. Frame {frame}. Terminating." + ShellColors.ENDC)

	try:
		hourly_cleanup()
		session_dir_clean_up()
		Session.cleanup(webapp)
	
	except:
		pass

	sys.exit(0)

# @atexit.register
# def function_for_exit_handling():
# 	print("function_for_exit_handling(): execution worked.")

###############################
# uWSGI Specific
try:
	import uwsgi
	uwsgi.register_signal(1, "", hourly_cleanup)
	uwsgi.add_timer(1, 60)  # Signal 1 every 60 seconds (1 minute)

	print(ShellColors.OKGREEN + f"[{ datetime.datetime.now() }][{__name__}] uWSGI timer registered." + ShellColors.ENDC)

except ImportError:
	print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{__name__}] Not running under uWSGI (no timer active)." + ShellColors.ENDC)

###############################


##############################
# Webserver
##############################
# Routes

@webapp.before_request
def manage_session():

	_func_name = "manage_session()"

	if(__excessive_logging_ and (request.endpoint != "static")): print(ShellColors.BOLD_PURPLE + f"[{ datetime.datetime.now() }][{_func_name}] Before request - Endpoint: {ShellColors.WARNING}{request.endpoint}{ShellColors.BOLD_PURPLE} | Path: {ShellColors.WARNING}{request.path}" + ShellColors.ENDC)

	# Assign a unique client ID if not already present
	if "client_id" not in session:

		if(__excessive_logging_): print(ShellColors.BOLD_PURPLE + f"[{ datetime.datetime.now() }][{_func_name}] Before request - First connection" + ShellColors.ENDC)

		session.clear()
		session["client_id"] = str(uuid.uuid4().hex)
		session["created_at"] = datetime.datetime.now()

		if(__excessive_logging_): print(ShellColors.BOLD_PURPLE + f"[{ datetime.datetime.now() }][{_func_name}] Before request - Session Info: → {ShellColors.WARNING}{session}" + ShellColors.ENDC)


	else:
		if(__excessive_logging_): print(ShellColors.BOLD_PURPLE + f"[{ datetime.datetime.now() }][{_func_name}] Before request - Known visitor has returned. `client_id`={ShellColors.WARNING}{session.get('client_id')}" + ShellColors.ENDC)
	
		#  Check cookie creation time
		creation_time = session.get("created_at")
		time_delta = datetime.datetime.now() - creation_time

		if( time_delta > MAX_SESSION_LIFETIME):

			if(__excessive_logging_): print(ShellColors.BOLD_PURPLE + f"[{ datetime.datetime.now() }][{_func_name}] Before request - Known visitor with expired session. Time Delta = {time_delta}" + ShellColors.ENDC)

			if(request.endpoint == "disconnect"):
				return
			
			if(request.endpoint in ["upload", "save_to_client", "save_to_server"]):
				client_id = session.get("client_id")
				timeout_cleanup(client_id)
				hourly_cleanup()
				# session.clear()
				return jsonify({"keyword":"PLEASE", "value":"Reload the page", "comment":"Session has expired"}), 522

		# Refresh session
		session["created_at"] = datetime.datetime.now()
		session.modified = True


@webapp.route("/favicon.ico")
def favicon():
	return webapp.send_static_file('favicon.ico')


@webapp.route("/")
def index():
	return render_template("index.html")


@webapp.route("/upload", methods=["POST"])
def upload():
	# If a file was uploaded (multipart/form-data), log the filename(s).
	# This will show up in the Flask debug console when running with debug=True.

	_func_name = "upload()"

	# Get cookie value
	client_id = session.get("client_id")

	print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] User triggered file upload. check {TMP_UPLOAD_DIR}. client_id={ShellColors.WARNING}{client_id}" + ShellColors.ENDC)

	responseFitsHeader = []

	if(request.files):

		uploaded_file = request.files["file"]  # Can be treated like a usual file object

		if (uploaded_file == None or uploaded_file.filename == ""):
			return jsonify({}), 400

		# Sanitize filename
		uploaded_file.filename = secure_filename(uploaded_file.filename)[:MAX_FILENAME_LENGTH] if uploaded_file else None
		filename = uploaded_file.filename

		try:

			with(fits.open(uploaded_file, memmap=False, mode="update")) as HDUList:

				Header: fits.Header = HDUList[0].header
				Data: np.ndarray = HDUList[0].data

				# Handle client and save data
				session["ClientHDU"] = [client_id, Header, Data, filename]

				# Save Data array as fallback. Handled in download and disconnect section
				np.save(os.path.join(TMP_UPLOAD_DIR, f"{client_id}.npy"), Data)

				# Build response header excluding CHECKSUM and DATASUM
				for card in Header.cards:

					# Exclude CHECKSUM and DATASUM
					if card.keyword.upper() in ("CHECKSUM", "DATASUM"):
						continue

					# Build response header
					responseFitsHeader.append({
						"keyword": card.keyword.upper(),
						# Convert HISTORY and COMMENT to strings for consistent JSON serialization
						"value": str(card.value) if (card.keyword.upper() in ("HISTORY", "COMMENT")) else card.value,
						"comment": "" if card.comment is None else card.comment
					})

			# Finalize the response
			return jsonify({
				"fitsheader": responseFitsHeader
			})
		
		except Exception as exception:
			print( ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] Error during FITS parsing: " + str(exception) + ShellColors.ENDC)

	return jsonify({}), 400


@webapp.route("/savetoclient", methods=["POST"])
def save_to_client():
	_func_name = "save_to_client()"
	print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] User triggered file download." + ShellColors.ENDC)
	return handle_filesaving(_func_name, "download")


@webapp.route("/savetoserver", methods=["POST"])
def save_to_server():
	_func_name = "save_to_server()"
	print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] User triggered file upload and saving." + ShellColors.ENDC)
	# return handle_filesaving(_func_name, "save")
	return jsonify({}), 400


@webapp.route("/abort", methods=["GET"])
def abort_editing():
	_func_name = "abort_editing()"
	print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] Abort triggered. Removing temporary files." + ShellColors.ENDC)
	return handle_abort(_func_name, mode="abort")


# POST because of sendbeacon on client side
@webapp.route("/disconnect", methods=["POST"])
def disconnect():
	_func_name = "disconnect()"
	print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] Disconnect triggered. Removing temporary files." + ShellColors.ENDC)
	return handle_abort(_func_name, mode="disconnect")


def handle_filesaving(_func_name= "handle_filesaving", mode=""):

	if( mode is None ):
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] No `mode` selected." + ShellColors.ENDC)
		return jsonify({}), 400

	client_id = session.get("client_id")
	print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] User triggered saving. Mode=`{mode}`. Check `{TMP_UPLOAD_DIR}` and `{SERVER_UPLOAD_DIR}`. client_id={ShellColors.WARNING}{client_id}" + ShellColors.ENDC)

	try:
		# Read received data
		receivedData = request.get_json()

		if( receivedData is None ):
			raise ValueError("No data received from client.")

	except Exception as exception:
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] Error while accessing received data. " + str(exception) + ShellColors.ENDC)
		return jsonify({}), 400

	try:
		# Parse incoming information
		receivedHeaderJSON = receivedData.get("fitsheader")

		if( receivedHeaderJSON is None):
			raise ValueError(f"Missing header information (JSON) in received data.")

		if( client_id not in session.get("ClientHDU") ):
			raise ValueError(f"No HDUs for this client_id {client_id}.")
		
	except Exception as exception:
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] Missing HeaderJSON or no error in `session['ClientHDU']`. " + str(exception) + ShellColors.ENDC)
		return jsonify(
			{
				"Content-Type": "application/json",
				"message": str(exception)
			}), 400

	try:
		# Use intermediately saved data
		Data = session.get("ClientHDU")[2]

		print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] Success: Data = session.get('ClientHDU')[2] is not None." + ShellColors.ENDC)

		if(Data is None):
			print(ShellColors.WARNING + f"[{ datetime.datetime.now() }][{_func_name}] Data is None: Empty result. Falling back to TMP data. " + ShellColors.ENDC) 

		tmp_npy_path = os.path.join(TMP_UPLOAD_DIR, secure_filename(f"{client_id}.npy"))

		if ((Data is None) and os.path.exists(tmp_npy_path)):
			Data = np.load(tmp_npy_path)
			print(ShellColors.OKGREEN + f"[{ datetime.datetime.now() }][{_func_name}] Data is None: Data from TMP has been loaded." + ShellColors.ENDC)
	
	except Exception as exception:
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] Error while retrieving data. " + str(exception) + ShellColors.ENDC)
		return jsonify({}), 400

	# Prepare Header and append data
	Header = fits.Header()

	for entry in receivedHeaderJSON:

		#######################################################################
		# ToDo for making it more secure. The client always sends dirty stuff #
		#######################################################################
		Header[entry["keyword"]] = (entry["value"], entry["comment"])

		# print(ShellColors.OKCYAN + f"[{ datetime.datetime.now() }][{_func_name}] | Data type checks: {entry['keyword']} = {entry['value']} | type = {type(entry['value'])}" + ShellColors.ENDC)

	Header["History"] = f"Modified with Chilldi FITS Editor on {datetime.datetime.now(datetime.timezone.utc).isoformat()}"
	Header["History"] = f"https://chilldi.juergn.net"

	# Data merging
	try:
		PrimaryHDU = fits.PrimaryHDU(data=Data, header=Header)
		PrimaryHDU.add_checksum()
		PrimaryHDU.add_datasum()
		hdul = fits.HDUList([PrimaryHDU])

		file_object_for_upload = None

		if( mode == "download"):

			# Open file in memory
			file_object_for_upload = io.BytesIO()

		if( mode == "save"):
			# Open file on filesystem
			filename = session.get("ClientHDU")[3]
			file_object_for_upload = open(os.path.join(SERVER_UPLOAD_DIR, f"{client_id}"+f"_{filename}"), mode="wb")

		# Write in any case
		hdul.writeto(file_object_for_upload, overwrite=True)
		file_object_for_upload.seek(0)

		if( mode == "download"):
			print(ShellColors.OKGREEN + f"[{ datetime.datetime.now() }][{_func_name}] Sending file to client. client_id=`{ShellColors.WARNING}{client_id}`" + ShellColors.ENDC)
			return send_file(
				file_object_for_upload,
				as_attachment=True,
				download_name="modified.fits",
				mimetype="application/fits"
			), 200

		if( mode == "save"):
			file_object_for_upload.close()
			print(ShellColors.OKGREEN + f"[{ datetime.datetime.now() }][{_func_name}] Saving complete. client_id=`{ShellColors.WARNING}{client_id}`" + ShellColors.ENDC)
			return jsonify(
				{
					"message": "Saving was successful."
				}) , 200

	except Exception as exception:
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] Failed to create FITS Header. Error: " + str(exception) + ShellColors.ENDC)
		file_object_for_upload.close()
		return jsonify({}), 400


def handle_abort(_func_name= "handle_abort", mode=""):
	if( mode is None ):
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] No `mode` selected. " + ShellColors.ENDC)
		return jsonify({}), 400
	
	client_id = session.get("client_id")

	# Delete files associated with `client_id`
	if( session.get("ClientHDU") is not None): 
		if( client_id in session.get("ClientHDU") ):

			session.pop("ClientHDU", None)
			print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] Editing stopped by client." + ShellColors.ENDC)

	try:
		# Binary file in ./tmp
		tmp_npy_path = os.path.join(TMP_UPLOAD_DIR, secure_filename(f"{client_id}.npy"))
		if(os.path.exists(tmp_npy_path)): os.remove(tmp_npy_path)

	except Exception as exception:
		print(ShellColors.FAIL + f"[{ datetime.datetime.now() }][{_func_name}] Error while deleting the temporary files: " + str(exception) + ShellColors.ENDC)


	if ( mode == "abort"):
		print(ShellColors.ENDC + f"[{ datetime.datetime.now() }][{_func_name}] Editing stopped by client. Data dropped." + ShellColors.ENDC)
		return jsonify({"message": "Editing aborted."}), 200

	if( mode == "disconnect"):
		# Clear the user's session and instruct the browser to remove the session cookie.
		response = jsonify({"disconnected": True})

		# Ensure the session cookie is deleted on the client side.
		try:
			response.delete_cookie(webapp.session_cookie_name)
			session.clear()
		except Exception:
			# delete_cookie may fail in some contexts; session.clear() is still the primary measure.
			session.clear()
	
		return response, 200


if __name__ == "__main__":
	
	# Register Signal Handler
	signal.signal(signal.SIGINT, handle_exit)   # Ctrl+C
	signal.signal(signal.SIGTERM, handle_exit)  # kill or Docker stop
	
	if(__online_mode__):
		webapp.run(port=11337)
	else:
		webapp.run(debug=__server_debug_mode__, host="0.0.0.0", port=11337)
		# webapp.run(debug=__debug_mode__, port=11337)
