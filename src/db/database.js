import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("mhike.db");

export const initDB = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS hikes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        location TEXT,
        date TEXT,
        parking TEXT,
        length REAL,
        difficulty TEXT,
        description TEXT,
        weather TEXT,
        groupSize INTEGER
      );
    `);
  } catch (error) {
    console.log("Error initializing DB:", error);
  }
};

// Insert Hike
export const insertHike = (hike, successCallback) => {
  try {
    const result = db.runSync(
      "INSERT INTO hikes (name, location, date, parking, length, difficulty, description, weather, groupSize) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        hike.name,
        hike.location,
        hike.date,
        hike.parking,
        hike.length,
        hike.difficulty,
        hike.description,
        hike.weather,
        hike.groupSize,
      ]
    );
    // Map the new result format to what the UI expects
    successCallback({ insertId: result.lastInsertRowId });
  } catch (error) {
    console.log("Insert Error:", error);
    alert("DB Insert Error: " + error.message);
  }
};

// Get All Hikes
export const getHikes = (setHikes) => {
  try {
    const allRows = db.getAllSync("SELECT * FROM hikes");
    setHikes(allRows); // Pass the array directly to the UI
  } catch (error) {
    console.log("Get Hikes Error:", error);
  }
};

// Update Hike
export const updateHike = (hike, successCallback) => {
  try {
    db.runSync(
      "UPDATE hikes SET name=?, location=?, date=?, parking=?, length=?, difficulty=?, description=?, weather=?, groupSize=? WHERE id=?",
      [
        hike.name,
        hike.location,
        hike.date,
        hike.parking,
        hike.length,
        hike.difficulty,
        hike.description,
        hike.weather,
        hike.groupSize,
        hike.id,
      ]
    );
    successCallback({ rowsAffected: 1 });
  } catch (error) {
    console.log("Update Error:", error);
  }
};

// Delete Hike
export const deleteHike = (id, successCallback) => {
  try {
    db.runSync("DELETE FROM hikes WHERE id = ?", [id]);
    successCallback();
  } catch (error) {
    console.log("Delete Error:", error);
  }
};

// Delete All (Reset)
export const deleteAllHikes = (successCallback) => {
  try {
    db.runSync("DELETE FROM hikes");
    successCallback();
  } catch (error) {
    console.log("Reset Error:", error);
  }
};
