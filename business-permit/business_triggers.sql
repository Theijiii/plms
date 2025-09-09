USE business_permit_db;

DELIMITER $$

CREATE TRIGGER after_business_permit_update
AFTER UPDATE ON business_permit_application
FOR EACH ROW
BEGIN

    UPDATE permit_tracking_db.permit_master
    SET status = NEW.status,
        last_updated = NOW()
    WHERE permit_type = 'Business'
      AND permit_id = NEW.permit_id;

    INSERT INTO permit_tracking_db.permit_status_history (master_id, old_status, new_status, changed_by)
    SELECT master_id, OLD.status, NEW.status, 'System: Business Permit'
    FROM permit_tracking_db.permit_master
    WHERE permit_type = 'Business'
      AND permit_id = NEW.permit_id;
END$$

DELIMITER ;
