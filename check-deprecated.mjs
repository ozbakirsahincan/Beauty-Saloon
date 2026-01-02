#!/usr/bin/env node
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { 
  findConfigFile, 
  readConfigFile, 
  parseJsonConfigFileContent,
  createProgram,
  forEachChild,
  isIdentifier,
  isPropertyAccessExpression,
  sys
} = require('typescript');

const configPath = findConfigFile('./', sys.fileExists, 'tsconfig.json');
if (!configPath) {
  console.error('tsconfig.json bulunamadı');
  process.exit(1);
}

const configFile = readConfigFile(configPath, sys.readFile);
const parsedConfig = parseJsonConfigFileContent(
  configFile.config,
  sys,
  './'
);

const program = createProgram(parsedConfig.fileNames, parsedConfig.options);
const checker = program.getTypeChecker();

let errorCount = 0;

function checkNode(node, sourceFile) {
  // Sadece identifier ve property access'leri kontrol et
  if (!isIdentifier(node) && !isPropertyAccessExpression(node)) {
    forEachChild(node, child => checkNode(child, sourceFile));
    return;
  }

  try {
    const symbol = checker.getSymbolAtLocation(node);
    if (!symbol) {
      forEachChild(node, child => checkNode(child, sourceFile));
      return;
    }

    // JSDoc taglerini al
    const jsDocTags = symbol.getJsDocTags ? symbol.getJsDocTags() : [];
    const deprecatedTag = jsDocTags.find(tag => tag.name === 'deprecated');
    
    if (deprecatedTag) {
      // Built-in DOM API'lerini filtrele
      const symbolName = symbol.getName();
      const isBuiltIn = symbol.declarations?.some(decl => {
        const fileName = decl.getSourceFile().fileName;
        return fileName.includes('node_modules/typescript/lib/') || 
               fileName.includes('lib.dom.d.ts') ||
               fileName.includes('lib.es');
      });

      // Sadece node_modules içindeki library'lerden gelen deprecated'ları göster
      const isFromLibrary = symbol.declarations?.some(decl => {
        const fileName = decl.getSourceFile().fileName;
        return fileName.includes('node_modules') && 
               !fileName.includes('node_modules/typescript/lib/');
      });

      if (isFromLibrary && !isBuiltIn) {
        const { line, character } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
        const fileName = sourceFile.fileName.replace(process.cwd() + '/', '');
        
        console.error(
          `${fileName}:${line + 1}:${character + 1} - error: '${node.getText(sourceFile)}' is deprecated`
        );
        
        if (deprecatedTag.text && deprecatedTag.text.length > 0) {
          const reason = deprecatedTag.text.map(t => t.text).join('');
          console.error(`  ${reason}`);
        }
        
        errorCount++;
      }
    }
  } catch (e) {
    // Ignore errors
  }

  forEachChild(node, child => checkNode(child, sourceFile));
}

console.log('🔍 Deprecated kullanımları kontrol ediliyor...\n');

for (const sourceFile of program.getSourceFiles()) {
  const fileName = sourceFile.fileName;
  
  // Sadece src içindeki dosyaları kontrol et
  if (
    !fileName.includes('node_modules') &&
    !fileName.includes('dist') &&
    fileName.includes('/src/') &&
    (fileName.endsWith('.ts') || fileName.endsWith('.tsx'))
  ) {
    checkNode(sourceFile, sourceFile);
  }
}

if (errorCount > 0) {
  console.error(`\n❌ ${errorCount} deprecated kullanım bulundu!\n`);
  process.exit(1);
} else {
  console.log('✅ Deprecated kullanım bulunamadı.\n');
  process.exit(0);
}