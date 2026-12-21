-- Exact Google Maps pin per property (blank = auto text search by name/locality/city).
ALTER TABLE properties ADD COLUMN map_lat REAL;
ALTER TABLE properties ADD COLUMN map_lng REAL;
