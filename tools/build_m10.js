const fs = require('fs');

const data = {
    id: "m10",
    title: "Gerações de Computadores",
    sections: [],
    bossFight: []
};

// The file will be built by concatenating the 7 part files
const parts = [];
for (let i = 1; i <= 7; i++) {
    parts.push(fs.readFileSync(__dirname + '/data_m10_part' + i + '.js', 'utf8'));
}

const bossFight = fs.readFileSync(__dirname + '/data_m10_boss.js', 'utf8');
const closing = fs.readFileSync(__dirname + '/data_m10_close.js', 'utf8');

const output = '// Módulo m10: Gerações de Computadores\nappData.push({\n    "id": "m10",\n    "title": "Gerações de Computadores",\n    "sections": [\n' +
    parts.join(',\n') + '\n    ],\n    "bossFight": ' + bossFight + '\n});\n';

fs.writeFileSync(__dirname + '/data_m10.js', output);
console.log('data_m10.js written successfully (' + output.length + ' chars)');
