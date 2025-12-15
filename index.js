const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('amor_doce.db');

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS personagens (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT null,
        categoria TEXT NOT null,
        fase TEXT NOT null
        )
    `);

    const personagens = [
        ['Castiel', 'paquera', 'High School'],
        ['Nathaniel', 'paquera', 'High School'],
        ['Lysandre', 'paquera', 'High School'],
        ['Kentin', 'paquera', 'High School'],
        ['Armin', 'paquera', 'High School'],
        ['Priya', 'paquera', 'High School'],
        ['Hyun', 'paquera', 'Campus'],
        ['Rayan', 'paquera', 'Campus'],
        ['Rosalya', 'amiga', 'High School'],
        ['Ambre', 'estudante', 'High School'],
        ['Violette', 'estudante', 'High School'],
        ['Iris', 'estudante', 'High School'],
        ['Alexy', 'amigo', 'High School']                  
    ];

    const insert = db.prepare(
        'INSERT INTO personagens (nome, categoria, fase) VALUES (?, ?, ?)'
    );

    personagens.forEach(p => insert.run(p[0], p[1], p[2]));
    insert.finalize();

    // atualizar a categoria Rosalya para 'paquera'
    db.run(
        'UPDATE personagens SET categoria = ? WHERE nome = ?',
        ['paquera', 'Rosalya'],
        function (err) {
            if (err) {
                console.error('Erro no UPDATE:', err);
                return;
            }
            console.log('Linhas atualizadas:', this.changes);
        }
    );

    db.all('SELECT * FROM personagens', (err, rows) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log(rows);
    });
});
    
db.close();