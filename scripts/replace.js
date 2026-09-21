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

    // 1. Replace Image and remove profile info
    const profileRegex = /<div className="profile-img-wrap">[\s\S]*?<img src="[^"]*sibghat-image\.jpg" alt="[^"]*" className="rounded-circle"[^>]*\/>[\s\S]*?<\/div>[\s\S]*?<div className="profile-info">[\s\S]*?<h4[^>]*>Sibghat Shaikh<\/h4>[\s\S]*?<p[^>]*>CEO @ Aktivacity<\/p>[\s\S]*?<\/div>/gi;
    
    content = content.replace(profileRegex, `<div className="profile-img-wrap">
                                            <img src="/assets/aktivacity_logo.jpg" alt="Aktivacity" className="rounded-circle" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                                        </div>`);

    // 2. Replace LinkedIn link
    const linkRegex = /href="https:\/\/www\.linkedin\.com\/in\/sibghatshaikh\/?"/gi;
    content = content.replace(linkRegex, 'href="https://linkedin.com/company/aktivacity"');

    // 3. Just in case there are other occurrences of "Sibghat Shaikh" that aren't inside the exact block
    const pureNameRegex = /Sibghat Shaikh/gi;
    // but maybe we shouldn't indiscriminately replace pure name, as they might be mentioned elsewhere. 
    // Based on the user's request, the change is for the FAQ section "sibghat shaikh wali image ha wo hatao me image de raha folder me wo lagao or btn pr jo link laga ha wo hatao me link de raha wo lagao or Sibghat Shaikh CEO @ Aktivacity ye text rem hi krdo or jitny bh services or sub services pages hain sb me kro ye". 
    // The regex above precisely matches this profile block.

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated:', file);
    }
});
