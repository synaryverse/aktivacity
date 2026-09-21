const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.js')) {
            results.push(file);
        }
    });
    return results;
}

const targetDirs = [
    'c:/Users/dell/Downloads/aktivacity-main (4)/aktivacity-main/app/services',
    'c:/Users/dell/Downloads/aktivacity-main (4)/aktivacity-main/app/blog',
    'c:/Users/dell/Downloads/aktivacity-main (4)/aktivacity-main/app/team-details',
    'c:/Users/dell/Downloads/aktivacity-main (4)/aktivacity-main/components/sections',
    'c:/Users/dell/Downloads/aktivacity-main (4)/aktivacity-main/components/data'
];

let filesToProcess = [];
targetDirs.forEach(d => {
    if (fs.existsSync(d)) {
        filesToProcess = filesToProcess.concat(walk(d));
    }
});

filesToProcess.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // We look for the image tag we just inserted:
    // <img src="/assets/aktivacity_logo.jpg" alt="Aktivacity" className="rounded-circle" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
    
    // Replace it with one having border
    const imgRegex = /<img src="\/assets\/aktivacity_logo\.jpg" alt="Aktivacity" className="rounded-circle" style={{ width: '80px', height: '80px', objectFit: 'cover' }} \/>/g;
    
    content = content.replace(imgRegex, `<img src="/assets/aktivacity_logo.jpg" alt="Aktivacity" className="rounded-circle" style={{ width: '80px', height: '80px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.2)' }} />`);

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated with border:', file);
    }
});
