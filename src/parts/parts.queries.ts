export const partQueries = {
    readParts: `
        SELECT part_id, sku, part_name, category, manufacturer, quantity_in_stock,
               unit_price, bin_location, specifications, last_restocked, needs_reorder
        FROM thermostock_db.hvac_parts
    `,
    readPartsBySearch: `
        SELECT part_id, sku, part_name, category, manufacturer, quantity_in_stock,
               unit_price, bin_location, specifications, last_restocked, needs_reorder
        FROM thermostock_db.hvac_parts
        WHERE part_name LIKE ? OR sku LIKE ? OR category LIKE ? OR manufacturer LIKE ?
    `,
    readPartById: `
        SELECT part_id, sku, part_name, category, manufacturer, quantity_in_stock,
               unit_price, bin_location, specifications, last_restocked, needs_reorder
        FROM thermostock_db.hvac_parts
        WHERE part_id = ?
    `,
    createPart: `
        INSERT INTO thermostock_db.hvac_parts
        (sku, part_name, category, manufacturer, quantity_in_stock, unit_price, bin_location, specifications, last_restocked, needs_reorder)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    updatePart: `
        UPDATE thermostock_db.hvac_parts
        SET sku = ?, part_name = ?, category = ?, manufacturer = ?, quantity_in_stock = ?,
            unit_price = ?, bin_location = ?, specifications = ?, last_restocked = ?, needs_reorder = ?
        WHERE part_id = ?
    `,
    deletePart: `
        DELETE FROM thermostock_db.hvac_parts
        WHERE part_id = ?
    `
};