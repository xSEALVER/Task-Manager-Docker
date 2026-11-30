CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,   -- numéro unique généré tout seul
  title VARCHAR(255) NOT NULL,         -- le texte de la tâche
  done BOOLEAN DEFAULT FALSE,          -- faite ou pas
  priority VARCHAR(10) DEFAULT 'normale' -- servira à l'étape 5
);