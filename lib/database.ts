import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('survey.db');

export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS households (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      siteType TEXT,
      houseNumber TEXT,
      surname TEXT,
      headOfHousehold TEXT,
      phoneNumber TEXT,
      occupants INTEGER,
      village TEXT,
      ward TEXT,
      latitude REAL,
      longitude REAL,
      photoUri TEXT,
      createdAt TEXT
    );
  `);
}

export function saveHousehold(data: any) {
  db.runSync(
    `INSERT INTO households
      (
        siteType,
        houseNumber,
        surname,
        headOfHousehold,
        phoneNumber,
        occupants,
        village,
        ward,
        latitude,
        longitude,
        photoUri,
        createdAt
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.siteType,
      data.houseNumber,
      data.surname,
      data.headOfHousehold,
      data.phoneNumber,
      data.occupants,
      data.village,
      data.ward,
      data.latitude,
      data.longitude,
      data.photoUri,
      new Date().toISOString(),
    ]
  );
}

export function getHouseholds() {
  return db.getAllSync('SELECT * FROM households');
}