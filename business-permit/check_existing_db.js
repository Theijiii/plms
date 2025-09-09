import pool from "./db.js";

async function checkExistingDatabase() {
  let connection;
  try {
    connection = await pool.getConnection();
    
    console.log("Connected to business_permit_db database");
    
    const [tables] = await connection.execute("SHOW TABLES");
    console.log("\n=== EXISTING TABLES ===");
    tables.forEach(table => {
      console.log(`- ${Object.values(table)[0]}`);
    });
    
    for (const table of tables) {
      const tableName = Object.values(table)[0];
      console.log(`\n=== TABLE: ${tableName} ===`);
      
      const [columns] = await connection.execute(`DESCRIBE ${tableName}`);
      columns.forEach(col => {
        console.log(`- ${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key ? `(${col.Key})` : ''}`);
      });
      
      const [sampleData] = await connection.execute(`SELECT * FROM ${tableName} LIMIT 3`);
      if (sampleData.length > 0) {
        console.log("\nSample data:");
        console.log(JSON.stringify(sampleData, null, 2));
      }
    }
    
  } catch (err) {
    console.error("Database error:", err.message);
  } finally {
    if (connection) connection.release();
  }
}

checkExistingDatabase();
