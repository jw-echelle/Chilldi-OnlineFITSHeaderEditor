const NASA_FITS_KEYWORDS = [
	{"keyword":"SIMPLE","keyword_explanation":"Conforms to FITS standard","value_explanation":"boolean (T/F or TRUE/FALSE or 1/0)","value_pattern":"^(T|F|TRUE|FALSE|1|0)$","js_type":"bool"},
	{"keyword":"BITPIX","keyword_explanation":"Number of bits per data pixel","value_explanation":"integer (commonly 8,16,32,-32,-64)","value_pattern":"^[+\\-]?\\d+$","js_type":"number"},
	{"keyword":"NAXIS","keyword_explanation":"Number of data axes","value_explanation":"integer (0 or positive)","value_pattern":"^[+\\-]?\\d+$","js_type":"number"},
	{"keyword":"NAXIS1","keyword_explanation":"Length of data axis 1","value_explanation":"integer (pixels)","value_pattern":"^[+\\-]?\\d+$","js_type":"number"},
	{"keyword":"NAXIS2","keyword_explanation":"Length of data axis 2","value_explanation":"integer (pixels)","value_pattern":"^[+\\-]?\\d+$","js_type":"number"},
	{"keyword":"EXTEND","keyword_explanation":"Extensions follow in this FITS file","value_explanation":"boolean (T/F)","value_pattern":"^(T|F|TRUE|FALSE|1|0)$","js_type":"bool"},
	{"keyword":"ORIGIN","keyword_explanation":"Originating institution of the FITS file","value_explanation":"string (printable ASCII)","value_pattern":"^[ -~]{0,68}$","js_type":"text"},
	{"keyword":"DATE","keyword_explanation":"File creation date (FITS standard)","value_explanation":"date/time (ISO-like: YYYY-MM-DDThh:mm:ss)","value_pattern":"^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?)?$","js_type":"text"},
	{"keyword":"OBJECT","keyword_explanation":"Name of the observed object","value_explanation":"string (printable ASCII)","value_pattern":"^[ -~]{0,68}$","js_type":"text"},
	{"keyword":"TELESCOP","keyword_explanation":"Telescope name or code","value_explanation":"string (printable ASCII)","value_pattern":"^[ -~]{0,60}$","js_type":"text"},
	{"keyword":"INSTRUME","keyword_explanation":"Instrument name","value_explanation":"string (printable ASCII)","value_pattern":"^[ -~]{0,60}$","js_type":"text"},
	{"keyword":"OBSERVER","keyword_explanation":"Observer name","value_explanation":"string (printable ASCII)","value_pattern":"^[ -~]{0,60}$","js_type":"text"},
	{"keyword":"DATE-OBS","keyword_explanation":"Start date/time of the observation (UTC)","value_explanation":"ISO 8601 timestamp","value_pattern":"^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?$"},
	{"keyword":"EXPTIME","keyword_explanation":"Exposure time","value_explanation":"float (seconds)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"BUNIT","keyword_explanation":"Physical units of the array values","value_explanation":"unit string","value_pattern":"^[A-Za-z%°/\\\\\-\\s]{1,20}$","js_type":"text"},
	{"keyword":"BSCALE","keyword_explanation":"Scale factor for array values","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"BZERO","keyword_explanation":"Zero offset for array values","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CRPIX1","keyword_explanation":"Reference pixel on axis 1","value_explanation":"float (pixel coordinate)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CRPIX2","keyword_explanation":"Reference pixel on axis 2","value_explanation":"float (pixel coordinate)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CRVAL1","keyword_explanation":"Coordinate value at reference pixel (axis 1)","value_explanation":"float (world coordinate)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CRVAL2","keyword_explanation":"Coordinate value at reference pixel (axis 2)","value_explanation":"float (world coordinate)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CDELT1","keyword_explanation":"Coordinate increment per pixel (axis 1)","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CDELT2","keyword_explanation":"Coordinate increment per pixel (axis 2)","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CTYPE1","keyword_explanation":"Type of coordinate axis 1 (WCS)","value_explanation":"string (e.g. 'RA---TAN', 'WAVE')","value_pattern":"^[A-Za-z0-9\\-_/]{1,30}$","js_type":"text"},
	{"keyword":"CTYPE2","keyword_explanation":"Type of coordinate axis 2 (WCS)","value_explanation":"string (e.g. 'DEC--TAN', 'WAVE')","value_pattern":"^[A-Za-z0-9\\-_/]{1,30}$","js_type":"text"},
	{"keyword":"CUNIT1","keyword_explanation":"Unit of coordinate axis 1","value_explanation":"unit string (e.g. 'deg','Hz')","value_pattern":"^[A-Za-z%°/\\s\\-]{1,20}$","js_type":"text"},
	{"keyword":"CUNIT2","keyword_explanation":"Unit of coordinate axis 2","value_explanation":"unit string","value_pattern":"^[A-Za-z%°/\\s\\-]{1,20}$","js_type":"text"},
	{"keyword":"EQUINOX","keyword_explanation":"Equinox of celestial coordinates","value_explanation":"float year (e.g. 2000.0)","value_pattern":"^\\d{4}(\\.\\d+)?$","js_type":"number"},
	{"keyword":"COMMENT","keyword_explanation":"Free-form comment line","value_explanation":"string (any printable ASCII, typically long)","value_pattern":"^[ -~]{0,200}$","js_type":"text"},
	{"keyword":"ORIGIN","keyword_explanation":"Originating institution of the FITS file","value_explanation":"string","value_pattern":"^[ -~]{0,68}$","js_type":"text"},
	{"keyword":"AUTHOR","keyword_explanation":"Author of the file or pipeline","value_explanation":"string","value_pattern":"^[ -~]{0,68}$","js_type":"text"},
	{"keyword":"REFERENC","keyword_explanation":"Reference or bibliography entry","value_explanation":"string","value_pattern":"^[ -~]{0,120}$","js_type":"text"},
	{"keyword":"HISTORY","keyword_explanation":"Processing history entry","value_explanation":"string","value_pattern":"^[ -~]{0,200}$","js_type":"text"},
	{"keyword":"RADECSYS","keyword_explanation":"Reference frame for celestial coordinates","value_explanation":"string (e.g., ICRS, FK5)","value_pattern":"^[A-Za-z0-9\-]{1,10}$","js_type":"text"},
	{"keyword":"EPOCH","keyword_explanation":"Epoch of the observation","value_explanation":"float or string","value_pattern":"^\d{4}(\.\d+)?$","js_type":"number"},
	{"keyword":"SITEID","keyword_explanation":"Observatory site identifier","value_explanation":"string","value_pattern":"^[ -~]{0,40}$","js_type":"text"},
	{"keyword":"AIRMASS","keyword_explanation":"Airmass at mid-observation","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"OBSGEO-X","keyword_explanation":"Observatory geocentric X coordinate","value_explanation":"float (meters)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"OBSGEO-Y","keyword_explanation":"Observatory geocentric Y coordinate","value_explanation":"float (meters)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"OBSGEO-Z","keyword_explanation":"Observatory geocentric Z coordinate","value_explanation":"float (meters)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"LONPOLE","keyword_explanation":"Longitude of the celestial pole for certain projections","value_explanation":"float (degrees)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?$","js_type":"number"},
	{"keyword":"LATPOLE","keyword_explanation":"Latitude of the celestial pole for certain projections","value_explanation":"float (degrees)","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?$","js_type":"number"},
	{"keyword":"SPECSYS","keyword_explanation":"Spectral reference frame","value_explanation":"string (e.g., TOPOCENT, BARYCENT)","value_pattern":"^[A-Za-z0-9\-]{1,20}$","js_type":"text"},
	{"keyword":"CTYPE3","keyword_explanation":"Type of coordinate axis 3 (if present)","value_explanation":"string","value_pattern":"^[A-Za-z0-9\-_/]{1,30}$","js_type":"text"},
	{"keyword":"CUNIT3","keyword_explanation":"Unit of coordinate axis 3","value_explanation":"string","value_pattern":"^[A-Za-z%°/\\\\s\\-]{1,20}$","js_type":"text"},
	{"keyword":"CRPIX3","keyword_explanation":"Reference pixel on axis 3","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"CRVAL3","keyword_explanation":"Coordinate value at reference pixel (axis 3)","value_explanation":"float","value_pattern":"^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$","js_type":"number"},
	{"keyword":"DATE-END","keyword_explanation":"End date and time of the observation","value_explanation":"ISO 8601 timestamp","value_pattern":"^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?$","js_type":"text"},
	{"keyword":"ORIGINVER","keyword_explanation":"Version of the origin software","value_explanation":"string","value_pattern":"^[ -~]{0,40}$","js_type":"text"}
];

const REQUIRED_BESS_KEYWORDS = [
	{ "keyword": "RA", "keyword_explanation": "Right Ascension of the observed object", "value_explanation": "float (degrees, J2000; usually 0 to 360)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "DEC", "keyword_explanation": "Declination of the observed object", "value_explanation": "float (degrees, J2000; usually -90 to +90)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "EQUINOX", "keyword_explanation": "Equinox of the coordinate system (reference epoch)", "value_explanation": "float (e.g., 2000.0)", "value_pattern": "^\\d{4}(\\.\\d+)?$", "js_type": "number" },
	{ "keyword": "OBJNAME", "keyword_explanation": "Name of the observed object", "value_explanation": "string (common astronomical name, avoid single-quote)", "value_pattern": "^[ -~]{0,68}$", "js_type": "text" },
	{ "keyword": "DATE-OBS", "keyword_explanation": "Start date and time of the observation (UTC)", "value_explanation": "string (ISO 8601)", "value_pattern": "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?$", "js_type": "text" },
	{ "keyword": "DATE-END", "keyword_explanation": "End date and time of the observation (UTC)", "value_explanation": "string (ISO 8601)", "value_pattern": "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?$", "js_type": "text" },
	{ "keyword": "EXPTIME", "keyword_explanation": "Exposure time", "value_explanation": "float (seconds, positive)", "value_pattern": "^\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "BSS_INST", "keyword_explanation": "Instrument used for the observation", "value_explanation": "string (instrument code/name)", "value_pattern": "^[ -~]{0,40}$", "js_type": "text" },
	{ "keyword": "TELESCOP", "keyword_explanation": "Telescope name or identifier", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text" },
	{ "keyword": "DETNAM", "keyword_explanation": "Detector name", "value_explanation": "string", "value_pattern": "^[ -~]{0,40}$", "js_type": "text" },
	{ "keyword": "INSTRUME", "keyword_explanation": "Instrument name", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text" },
	{ "keyword": "BSS_SITE", "keyword_explanation": "Observation site name or code", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text" },
	{ "keyword": "BSS_LAT", "keyword_explanation": "Latitude of the observation site", "value_explanation": "float (degrees, positive north)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "BSS_LONG", "keyword_explanation": "Longitude of the observation site", "value_explanation": "float (degrees, positive east)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "BSS_ELEV", "keyword_explanation": "Elevation of the observation site", "value_explanation": "float (meters above sea level)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "OBSERVER", "keyword_explanation": "Name of the observer", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text" },
	{ "keyword": "CRVAL1", "keyword_explanation": "Coordinate value at reference pixel", "value_explanation": "float (same units as CUNIT1)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "CDELT1", "keyword_explanation": "Coordinate increment per pixel", "value_explanation": "float (same units as CUNIT1)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "CRPIX1", "keyword_explanation": "Reference pixel position", "value_explanation": "float (pixel index; can be non-integer)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "CUNIT1", "keyword_explanation": "Unit of coordinate axis", "value_explanation": "string (e.g., deg, Hz, m/s)", "value_pattern": "^[A-Za-z%°\\/\\-\\s]{1,20}$", "js_type": "text" },
	{ "keyword": "CTYPE1", "keyword_explanation": "Type of coordinate axis", "value_explanation": "string (e.g., RA---TAN, WAVE, VELO)", "value_pattern": "^[A-Za-z0-9\\-_]{1,30}$", "js_type": "text" },
	{ "keyword": "BSS_ITRP", "keyword_explanation": "Interpolation method used during data reduction", "value_explanation": "string (e.g., linear, spline, nearest)", "value_pattern": "^(linear|spline|nearest|cubic|lanczos|none)$", "js_type": "text" },
	{ "keyword": "BSS_VHEL", "keyword_explanation": "Heliocentric radial velocity of the object", "value_explanation": "float (km/s; can be negative)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number" },
	{ "keyword": "BSS_TELL", "keyword_explanation": "Telluric correction applied", "value_explanation": "string or boolean (YES/NO)", "value_pattern": "^(YES|NO|yes|no|True|False|true|false|1|0)$", "js_type": "text" },
	{ "keyword": "BSS_NORM", "keyword_explanation": "Normalization applied to spectrum", "value_explanation": "string or numeric (e.g., CONTINUUM or scaling factor)", "value_pattern": "^([A-Za-z0-9_\\-]{1,40}|[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?)$", "js_type": "text" }
];

const REQUIRED_BESS_KEYWORDS_NEW = [
	{ "keyword": "RA", "keyword_explanation": "Right Ascension of the observed object", "value_explanation": "float (degrees, J2000; usually 0 to 360)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Rektaszension (Right Ascension) des Objekts. Format: float, Einheit: Dezimalgrad, gültiger Bereich: 0–360, Beispiel: 269.076867" },
	{ "keyword": "DEC", "keyword_explanation": "Declination of the observed object", "value_explanation": "float (degrees, J2000; usually -90 to +90)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Deklination (Declination) des Objekts. Format: float, Einheit: Dezimalgrad, gültiger Bereich: -90–+90, Beispiel: 42.3566" },
	{ "keyword": "EQUINOX", "keyword_explanation": "Equinox of the coordinate system (reference epoch)", "value_explanation": "float (e.g., 2000.0)", "value_pattern": "^\\d{4}(\\.\\d+)?$", "js_type": "number", "comment_explanation": "Epoche der Koordinaten. Standardwert: 2000.0" },
	{ "keyword": "OBJNAME", "keyword_explanation": "Name of the observed object", "value_explanation": "string (common astronomical name, avoid single-quote)", "value_pattern": "^[ -~]{0,68}$", "js_type": "text", "comment_explanation": "Objektname. Format: char, Einheit: keine, gültiger Bereich: ASCII-anzeigbare Zeichen, Beispiel: HD37490" },
	{ "keyword": "DATE-OBS", "keyword_explanation": "Start date and time of the observation (UTC)", "value_explanation": "string (ISO 8601)", "value_pattern": "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?$", "js_type": "text", "comment_explanation": "Beginn der Belichtung. Format: char, obligatorisches Format: JJJJ-MM-TTThh:mm:ss, Beispiel: 2006-02-25T13:34:43.554" },
	{ "keyword": "DATE-END", "keyword_explanation": "End date and time of the observation (UTC)", "value_explanation": "string (ISO 8601)", "value_pattern": "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+\\-]\\d{2}:\\d{2})?$", "js_type": "text", "comment_explanation": "Ende der Belichtung. Format: char, obligatorisches Format: JJJJ-MM-TTThh:mm:ss, Beispiel: 2006-02-25T13:34:43.554" },
	{ "keyword": "EXPTIME", "keyword_explanation": "Exposure time", "value_explanation": "float (seconds, positive)", "value_pattern": "^\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Dauer der Belichtung. Format: float, Einheit: Sekunden, gültiger Bereich: >= 0, Beispiel: 600.0" },
	{ "keyword": "BSS_INST", "keyword_explanation": "Instrument used for the observation", "value_explanation": "string (instrument code/name)", "value_pattern": "^[ -~]{0,40}$", "js_type": "text", "comment_explanation": "Bezeichnung für das Instrument. Format: char (max. 40 Zeichen), Beispiel: C11 + LHIRES III (2400 l/mm) + Audine C. Buil" },
	{ "keyword": "TELESCOP", "keyword_explanation": "Telescope name or identifier", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text", "comment_explanation": "Bezeichnung für das Teleskop. Format: char (max. 40 Zeichen), Beispiel: C11" },
	{ "keyword": "DETNAM", "keyword_explanation": "Detector name", "value_explanation": "string", "value_pattern": "^[ -~]{0,40}$", "js_type": "text", "comment_explanation": "Bezeichnung für den Detektor. Format: char (max. 40 Zeichen), Beispiel: Audine" },
	{ "keyword": "INSTRUME", "keyword_explanation": "Instrument name", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text", "comment_explanation": "Bezeichnung für den Spektrographen. Format: char (max. 40 Zeichen), Beispiel: LhiresIII" },
	{ "keyword": "BSS_SITE", "keyword_explanation": "Observation site name or code", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text", "comment_explanation": "Name des Beobachtungsstandorts. Format: char (max. 40 Zeichen), Beispiel: OHP 193" },
	{ "keyword": "BSS_LAT", "keyword_explanation": "Latitude of the observation site", "value_explanation": "float (degrees, positive north)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Breitengrad des Beobachtungsstandorts. Format: float, Einheit: Dezimalgrad, gültiger Bereich: -90–+90, Beispiel: 45.5433" },
	{ "keyword": "BSS_LONG", "keyword_explanation": "Longitude of the observation site", "value_explanation": "float (degrees, positive east)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Längengrad des Beobachtungsstandorts. Format: float, Einheit: Dezimalgrad, gültiger Bereich: 0–360, Beispiel: 15.3544" },
	{ "keyword": "BSS_ELEV", "keyword_explanation": "Elevation of the observation site", "value_explanation": "float (meters above sea level)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Höhe des Beobachtungsstandorts. Format: float, Einheit: Meter, gültiger Bereich: 0–9000, Beispiel: 1235.6" },
	{ "keyword": "OBSERVER", "keyword_explanation": "Name of the observer", "value_explanation": "string", "value_pattern": "^[ -~]{0,60}$", "js_type": "text", "comment_explanation": "Name des Beobachters. Format: char, nur ASCII-Zeichen; mehrere Namen durch Komma trennen. Beispiel: Christian Buil, Valerie Desnoux" },
	{ "keyword": "CRVAL1", "keyword_explanation": "Coordinate value at reference pixel", "value_explanation": "float (same units as CUNIT1)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Wellenlänge des Referenzpixels. Format: float, Einheit: Angström, gültiger Bereich: 3000–10000, Beispiel: 6233.25" },
	{ "keyword": "CDELT1", "keyword_explanation": "Coordinate increment per pixel", "value_explanation": "float (same units as CUNIT1)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Dispersion. Format: float, Einheit: Angström/pixel, gültiger Bereich: > 0 und < 30, Beispiel: 0.116" },
	{ "keyword": "CRPIX1", "keyword_explanation": "Reference pixel position", "value_explanation": "float (pixel index; can be non-integer)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Referenzpixel. Format: float, Einheit: keine, gültiger Bereich: -∞ – +∞, Beispiel: 5" },
	{ "keyword": "CUNIT1", "keyword_explanation": "Unit of coordinate axis", "value_explanation": "string (e.g., deg, Hz, m/s)", "value_pattern": "^[A-Za-z%°\\/\\-\\s]{1,20}$", "js_type": "text", "comment_explanation": "Einheit der Wellenlänge. Standardwert: Angstrom" },
	{ "keyword": "CTYPE1", "keyword_explanation": "Type of coordinate axis", "value_explanation": "string (e.g., RA---TAN, WAVE, VELO)", "value_pattern": "^[A-Za-z0-9\\-_]{1,30}$", "js_type": "text", "comment_explanation": "Achsenbezeichnung. Standardwert: wavelength" },
	{ "keyword": "BSS_ITRP", "keyword_explanation": "Interpolation method used during data reduction", "value_explanation": "string (e.g., linear, spline, nearest)", "value_pattern": "^(linear|spline|nearest|cubic|lanczos|none)$", "js_type": "text", "comment_explanation": "Typische Auflösung R des Spektrographen. Format: integer, Einheit: keine, gültiger Bereich: positive Ganzzahl, Beispiel: 10000" },
	{ "keyword": "BSS_VHEL", "keyword_explanation": "Heliocentric radial velocity of the object", "value_explanation": "float (km/s; can be negative)", "value_pattern": "^[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?$", "js_type": "number", "comment_explanation": "Angewendete heliozentrische Korrektur. Format: signed float, Einheit: km/s, gültiger Bereich: -200–+200, Beispiel: 0.0" },
	{ "keyword": "BSS_TELL", "keyword_explanation": "Telluric correction applied", "value_explanation": "string or boolean (YES/NO)", "value_pattern": "^(YES|NO|yes|no|True|False|true|false|1|0)$", "js_type": "text", "comment_explanation": "Angabe, ob tellurische Linien entfernt wurden. Format: char, Beschreibung des angewandten Verfahrens: 'none', 'removed, no indication of method', oder 'methodxx' mit Beschreibung. Beispiel: correction of atmospheric lines with the file h2o.dat" },
	{ "keyword": "BSS_NORM", "keyword_explanation": "Normalization applied to spectrum", "value_explanation": "string or numeric (e.g., CONTINUUM or scaling factor)", "value_pattern": "^([A-Za-z0-9_\\-]{1,40}|[+\\-]?\\d+(\\.\\d+)?([eE][+\\-]?\\d+)?)$", "js_type": "text", "comment_explanation": "Angabe, ob eine Normierung auf das Kontinuum durchgeführt wurde. Format: char, Beschreibung des Verfahrens: 'none', 'corrected, no indication of method', oder 'methodxx' mit Beschreibung. Beispiel: normalised with the IRAF continuum routine (spline 3 order 2)" }
];

const __debug_mode = true;

const pageTitle = "Chilldi - Online FITS Header Editor";
document.title = pageTitle;	
document.getElementById("page-title").textContent = pageTitle;

fileSelector = document.getElementById("fileSelector")
uploadButton = document.getElementById("fileUploadBtn")

const MAXFILESIZE = 256 * 1000 * 1000;
const acceptedFileTypes = ["image/fits", "image/fit"]

const abortButton        = document.getElementById("abortBtn")
const addKeywordButton   = document.getElementById("addKeywordBtn") 
const checkVdsButton     = document.getElementById("checkVdsBtn")
const checkBessButton    = document.getElementById("checkBessBtn")
const downloadFitsButton = document.getElementById("downloadModifiedBtn") 
const serverUploadButton = document.getElementById("serverUploadBtn")
const controlButtons = [abortButton,addKeywordButton,checkVdsButton,checkBessButton,downloadFitsButton,serverUploadButton]

uploadButton.onclick = async () => getFitsHeaderData();
addKeywordButton.onclick = () => addKeyword();
checkBessButton.onclick = () => checkBessConformity();
serverUploadButton.onclick = () => uploadToServer();
downloadFitsButton.onclick = () => downloadFitsFile();
abortButton.onclick = () => abortEditing();

const tbody = document.getElementById("tableBody");

// FITS Header
var fitsHeaderData = [];
var activeFileName = null;

async function getFitsHeaderData(){
	// Extract a file object
	const fileObject = fileSelector.files[0];
	
	if( fileObject && __debug_mode ) { console.log(fileObject.name); }

	// Validations
	if( !fileObject ) return alert("Select a FITS file first.");
	
	// if( !acceptedFileTypes.includes(fileObject.type) ) return alert("Select a proper FITS file. Aborting.");
	if( fileObject.size <= MAXFILESIZE ){
		
		// Prepare upload object
		const uploadFormData = new FormData();
		uploadFormData.append("file", fileObject);
		
		try {
			// Perform upload, wait for result in non-blocking manner
			const result = await fetch("/upload",
			{
				method: "POST",
				credentials: "include",
				body: uploadFormData
			});

			if(result.status == 522){
				console.warn("Session expired - Reload the page.")
				throw new Error("Session expired - Reload the page.")
			}

			const dataFromServer = await result.json();

			pageInfo = document.getElementById("file-info").textContent;
			document.getElementById("file-info").textContent = "Editing file: " + fileObject.name;
		
			if( result.ok ){
				fitsHeaderData = dataFromServer.fitsheader || [];
				activeFileName = sanitizeInput(fileObject.name)

				makeVisible(controlButtons);

				toggleInputs();

				renderHeaderTable()
			}
			else {
				throw new Error("Upload failed.")
			}
		}
		catch (err){
			alert("Upload error: " + err.message);
		}

	}
	else { return alert("Requested file is too large. Stay below " + MAXFILESIZE/1000000 + " MB."  );}
}

function renderHeaderTable(option=""){
	tbody.innerHTML = "";
	fitsHeaderData.forEach(
		(element, idx) => {

			const row = document.createElement("tr");

			// if(__debug_mode) { console.log( element ); }

			// Validate and sanitize header card
			const validCard = crosscheckHeaderCard( element )

			// Create input elements for each field
			const keywordInput = document.createElement("input");
			keywordInput.className = "form-control";
			keywordInput.dataset.name = "headerkeyword";
			keywordInput.type = "text";
			keywordInput.style.textTransform = "uppercase";
			keywordInput.maxLength = 8;
			keywordInput.placeholder = "KEYWORD";
			keywordInput.pattern = "^[A-Z][A-Z0-9_]{0,7}$";
			keywordInput.title = validCard.keyword_explanation;
			keywordInput.value = validCard.keyword;
			keywordInput.onchange = () => {fitsHeaderData[idx].keyword = (validateUserInput(keywordInput) ? keywordInput.value : "");};	

			const div_invalid_keyword = document.createElement("div");
			div_invalid_keyword.className = "invalid-feedback";
			div_invalid_keyword.style.fontSize = "0.8rem";
			div_invalid_keyword.innerText = "KEYWORD must be 1 to 8 characters, starting with an uppercase letter, and only containing uppercase letters, digits, _, or -";

			const valueInput = document.createElement("input");
			valueInput.className = "form-control";
			valueInput.dataset.name = "headervalue";
			valueInput.maxLength = 72;
			valueInput.title = validCard.value_explanation;
			valueInput.placeholder = validCard.value_explanation;
			valueInput.type = validCard.js_type;
			// allow any numeric format (decimals, scientific) when using a number input
			if (validCard.js_type === "number") {
				valueInput.step = "any";
				valueInput.pattern = null;
				valueInput.value = validCard.value;
			} else {
				valueInput.pattern = validCard.value_pattern;
				valueInput.value = validCard.value;
			}
			
			valueInput.onchange = () => {
			if(validateUserInput(valueInput)){
				// For number inputs, convert to number type
				if (validCard.js_type === "number") {
					fitsHeaderData[idx].value = Number(valueInput.value);
				}
				else {
					fitsHeaderData[idx].value = valueInput.value;
				}
			} 

			}
			
			const div_invalid_value = document.createElement("div");
			div_invalid_value.className = "invalid-feedback";
			div_invalid_value.innerText = validCard.value_explanation;
			
			const commentInput = document.createElement("input");
			commentInput.className = "form-control";
			commentInput.dataset.name = "headercomment";
			commentInput.type = "text";	
			commentInput.maxLength = 72;
			commentInput.placeholder = validCard.value_explanation;
			commentInput.pattern = "^[ -~]{0,72}$";
			commentInput.value = validCard.comment;
			commentInput.title = validCard.comment_explanation;
			commentInput.onchange = () => {
				fitsHeaderData[idx].comment = (validateUserInput(commentInput) ? commentInput.value : "");
			};
			
			const div_invalid_comment = document.createElement("div");
			div_invalid_comment.className = "invalid-feedback";
			div_invalid_comment.innerText = "Printable ASCII characters only.";
			row.appendChild(div_invalid_comment);
			
			const removeButton = document.createElement("button");
			removeButton.className = "btn btn-light";
			removeButton.dataset.index = idx;
			removeButton.innerText = "🗑️ Remove line";
			removeButton.onclick = () => removeHeaderLine(removeButton);
			
			const addButton = document.createElement("button");
			addButton.className = "btn btn-light";
			addButton.dataset.index = idx;
			addButton.innerText = "↩️ Add new line below";
			addButton.onclick = () => addHeaderLine(addButton);

			// Assemble table cells
			const keywordTd = document.createElement("td");
			keywordTd.appendChild(keywordInput);
			keywordTd.appendChild(div_invalid_keyword);
			const valueTd = document.createElement("td");
			valueTd.appendChild(valueInput);
			valueTd.appendChild(div_invalid_value);
			const commentTd = document.createElement("td");
			commentTd.appendChild(commentInput);
			commentTd.appendChild(div_invalid_comment);
			const actionTd = document.createElement("td");
			actionTd.appendChild(addButton);
			actionTd.appendChild(removeButton);

			// Append cells to row
			row.appendChild(keywordTd);
			row.appendChild(valueTd);
			row.appendChild(commentTd);
			row.appendChild(actionTd);

			// Append the row to the table body
			tbody.appendChild(row);

			if( option === "add-disabled" ){
				keywordInput.disabled = true;
				valueInput.disabled = true;
				commentInput.disabled = true;
				addButton.disabled = true;
				removeButton.disabled = true;
			}
		}
	);
}

function removeHeaderLine( button ){
	// Get index from button data attribute
	const index = parseInt( button.dataset.index );

	// Remove from data array
	fitsHeaderData.splice( index, 1 );

	// Re-render table
	renderHeaderTable();
}

function addHeaderLine( button ){
	// Get index from button data attribute
	const index = parseInt( button.dataset.index );

	// Insert a new empty header card after the specified index
	const newHeaderCard = { keyword: "", value: "", comment: "" };
	fitsHeaderData.splice( index + 1, 0, newHeaderCard );

	// Re-render table
	renderHeaderTable();
}

function makeVisible( buttons ){
	// Set controls to a visible state
	buttons.forEach(element => {
		element.style.display = "inline";
	});
}

function makeHidden( buttons ){
	// Set controls to a hidden state
	buttons.forEach(element => {
		element.style.display = "none";
	});
}

function toggleInputs(){
	abortButton.disabled = !abortButton.disabled;
	fileSelector.disabled= !fileSelector.disabled;
	uploadButton.disabled= !uploadButton.disabled;
	// serverUploadButton.disabled= !serverUploadButton.disabled;
}

function crosscheckHeaderCard( headercard ){
	// Find matching keyword info from BESS_KEYWORDS_WITH_PATTERNS
	const cleanedValue = sanitizeInput(headercard.value);
	const cleanedKeyword = sanitizeInput(headercard.keyword);
	const cleanedComment = sanitizeInput(headercard.comment);

	let keywordInfo = (NASA_FITS_KEYWORDS.concat(REQUIRED_BESS_KEYWORDS_NEW)).find(
		el => el.keyword === cleanedKeyword
	);
	var return_value = {}
	// compute a cleaned value once (used to decide input type/pattern)

	// If found, use its explanations and pattern
	if (keywordInfo) {
		return_value = {
			keyword: cleanedKeyword,
			value: cleanedValue,
			comment: cleanedComment,
			keyword_explanation: keywordInfo.keyword_explanation || "",
			explanation: keywordInfo.keyword_explanation || "",
			value_explanation: keywordInfo.value_explanation || "",
			value_pattern: keywordInfo.value_pattern || "^[ -~]{0,72}$",
			js_type: keywordInfo.js_type || (typeof cleanedValue === "number" ? "number" : "text"),
			comment_explanation: keywordInfo.comment_explanation || ""
		};
	} else {
		// Default fallback: if the cleaned value is a number, expose a numeric pattern,
		// otherwise accept printable ASCII up to 72 chars.
		return_value = {
			keyword: cleanedKeyword,
			value: cleanedValue,
			comment: cleanedComment,
			explanation: "",
			value_hint: "",
			value_pattern: "^[ -~]{0,72}$",
			js_type: (typeof cleanedValue === "number" ? "number" : "text")
		};
	}

	return return_value

};

function validateUserInput(object){
	// Check onchange
	if(object.dataset.name == "headerkeyword"){object.value = object.value.toUpperCase()}
	state = object.checkValidity();

	if(state){
		object.classList.add("is-valid");
		object.classList.remove("is-invalid");
	}
	else {
		object.classList.add("is-invalid");
		object.classList.remove("is-valid");
	}
	return state;
};

function sanitizeInput(input) {
	// Preserve numeric inputs (integers or floats) as their original type
	if (typeof input === 'number' && Number.isFinite(input)) {
		return input;
	}

	// Fallback: coerce to string and sanitize
	if (input === null || input === undefined) return '';
	const s = String(input).trim();

	// If string looks like an integer, return as number
	if (/^[+-]?\d+$/.test(s)) {
		try { return parseInt(s, 10); } catch (e) { /* fallthrough to sanitize */ }
	}

	// If string looks like a float (including scientific notation), return as number
	if (/^[+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?$/.test(s)) {
		try { const v = Number(s); if (Number.isFinite(v)) return v; } catch (e) { /* fallthrough */ }
	}

	return String(input)
		.replace(/[^ -~]/g, '_')
		.replace(/&/g, "_")
		.replace(/</g, "_")
		.replace(/>/g, "_")
		.replace(/\"/g, "_")
		.replace(/'/g, "_")
		.slice(0, 72);
}

function addKeyword(){
	// Append a new empty header card at the end
	const newHeaderCard = { keyword: "", value: "", comment: "" };
	fitsHeaderData.push( newHeaderCard );

	// Re-render table
	renderHeaderTable();
}

function checkBessConformity() {
	// Ensure data array exists
	fitsHeaderData = fitsHeaderData || [];

	// Collect missing required keywords
	const missing = [];
	REQUIRED_BESS_KEYWORDS.forEach(req => {
		const exists = fitsHeaderData.some(h => (h.keyword || "").toUpperCase() === req.keyword.toUpperCase());
		if (!exists) missing.push(req);
	});

	// If none missing, inform user
	if (missing.length === 0) {
		alert("All required BeSS keywords are present.");
		return;
	}

	if( confirm(`${missing.length} BeSS keyword(s) have been missing:\r\n\r\n${missing.map(m => m.keyword).join(",\r\n")}\r\n\r\nDo you want to add them now?`)){
		// Add each missing keyword as a new header card at the end
		missing.forEach(req => {
			fitsHeaderData.push({
				keyword: req.keyword,
				value: "",
				comment: req.keyword_explanation || ""
			});
		});
	}
	// Re-render table and notify user
	renderHeaderTable();
	// alert(`Added ${missing.length} missing BeSS keyword(s): ${missing.map(m => m.keyword).join(", ")}`);

}

async function downloadFitsFile() {

	// fitsHeaderData.forEach( (element, idx) => { if( __debug_mode ) { console.log( "Header line " + idx + ": " + JSON.stringify(element) ); } });

	const request_payload = { fitsheader: fitsHeaderData };

	try {
		const response = await fetch("/savetoclient", {
			method: "POST",
			credentials: "include",
			headers: {"Content-Type": "application/json"},
			body: JSON.stringify(request_payload)
		});

		if(response.status == 522){
			console.warn("Session expired - Reload the page.")
			throw new Error("Session expired - Reload the page.")
		}

		const blob = await response.blob();
		const url = window.URL.createObjectURL(blob);
		const anchor = document.createElement("a");

		anchor.href = url;
		anchor.download = "modified_" + activeFileName
		anchor.click();
		anchor.remove();
		URL.revokeObjectURL(url);

	}
	catch(err){
		alert("Error during download." + err.message)
	}
}

async function uploadToServer() {

	// fitsHeaderData.forEach( (element, idx) => {	if( __debug_mode ) { console.log( "Header line " + idx + ": " + JSON.stringify(element) ); }});

	const request_payload = { fitsheader: fitsHeaderData };

	try {
		const response = await fetch("/savetoserver", {
			method: "POST",
			credentials: "include",
			headers: {"Content-Type": "application/json"},
			body: JSON.stringify(request_payload)
		});

		if(response.status == 522){
			console.warn("%cSession expired - Reload the page.", 'background: #222; color: #bada55')
			throw new Error("Session expired - Reload the page.")
		}

		const resp = await response.json()

		if(__debug_mode){
			console.log("%c" + resp["message"], 'background: #222; color: #bada55')
		}

	}
	catch(err){
		alert("Error during download." + err.message)
	}
}


async function abortEditing(){

	try {
		const response = await fetch("/abort", {
			method: "GET",
			credentials: "include"
		})
		resp = await response.json()
		if(__debug_mode) { console.log(resp) }


		fitsHeaderData = [{keyword: "", value: "", comment: ""}]
		renderHeaderTable("add-disabled");
		activeFileName = {}
		
		document.getElementById("file-info").textContent = "No file loaded."
		toggleInputs();
		makeHidden(controlButtons);


	}
	catch(err){
		alert("Error during download." + " Please ")
	}
}

// ----------------------------
// Notify server on disconnect
// ----------------------------
window.addEventListener("beforeunload", async () => {
	try {

		const response = await navigator.sendBeacon("/disconnect")
		
	} catch (err) {
	console.warn("Disconnect beacon failed:", err);
	}
});


$(document).ready( function() {
	if(__debug_mode){ console.log("Page is ready."); }

});