export function getFilesWidth(files) {
    let width = 0;
    
    for (const {filename} of files) {
        const parts = filename.split('/');
        const folder = parts.length > 1
            ? parts
                .slice(0, -1)
                .join('/')
            : '';
        
        const fileName = parts.at(-1);
        
        // one character is taken by the indent, same as truncateMiddle(fileName, fileColWidth - 1)
        width = Math.max(width, fileName.length + 1, folder.length);
    }
    
    return width;
}

export function groupByFolder(files) {
    const groups = new Map();
    
    for (const f of files) {
        const parts = f.filename.split('/');
        const folder = parts.length > 1
            ? parts
                .slice(0, -1)
                .join('/')
            : '';
        
        const fileName = parts.at(-1);
        
        let group = groups.get(folder);
        
        if (!group) {
            group = {
                files: [],
            };
            groups.set(folder, group);
        }
        
        group.files.push({
            ...f,
            fileName,
        });
    }
    
    return groups;
}
