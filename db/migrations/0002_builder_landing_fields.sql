-- Builder profile fields + full landing page campaign fields.
ALTER TABLE builders ADD COLUMN description TEXT;
ALTER TABLE builders ADD COLUMN image TEXT;

ALTER TABLE landing_configs ADD COLUMN headline TEXT;
ALTER TABLE landing_configs ADD COLUMN cta_label TEXT;
ALTER TABLE landing_configs ADD COLUMN form_text TEXT;
ALTER TABLE landing_configs ADD COLUMN highlights TEXT;  -- JSON [{title,text}]
ALTER TABLE landing_configs ADD COLUMN trust TEXT;       -- JSON string[]
ALTER TABLE landing_configs ADD COLUMN why TEXT;         -- JSON [{title,text}]
ALTER TABLE landing_configs ADD COLUMN steps TEXT;       -- JSON [{title,text}]
