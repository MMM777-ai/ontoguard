CREATE TABLE security.asset (asset_id BIGINT PRIMARY KEY, service_name VARCHAR(80), owner_team VARCHAR(60));
CREATE TABLE security.finding (finding_id BIGINT PRIMARY KEY, asset_id BIGINT REFERENCES security.asset(asset_id), severity VARCHAR(30));
CREATE TABLE security.access_grant (grant_id BIGINT PRIMARY KEY, asset_id BIGINT REFERENCES security.asset(asset_id), account_id BIGINT);
