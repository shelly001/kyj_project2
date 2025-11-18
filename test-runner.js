// 간단한 기능 테스트 스크립트
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🧪 COUNTME 프로젝트 테스트 시작...\n');

console.log('✅ 1. 프로젝트 구조 확인');
const requiredFiles = [
  'src/App.jsx',
  'src/main.jsx',
  'src/pages/Home.jsx',
  'src/pages/Create.jsx',
  'src/pages/Countdown.jsx',
  'src/components/CountdownDisplay.jsx',
  'src/components/CreateForm.jsx',
  'src/components/ThemeSelector.jsx',
  'src/components/SharePopup.jsx',
  'src/hooks/useCountdown.js',
  'src/utils/date.js',
  'package.json',
  'vite.config.js',
  'tailwind.config.js'
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`   ✓ ${file}`);
  } else {
    console.log(`   ✗ ${file} - 파일 없음!`);
    allFilesExist = false;
  }
});

console.log('\n✅ 2. package.json 의존성 확인');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredDeps = [
  'react',
  'react-dom',
  'react-router-dom',
  'framer-motion',
  'dayjs',
  'lucide-react'
];

requiredDeps.forEach(dep => {
  if (packageJson.dependencies[dep]) {
    console.log(`   ✓ ${dep}: ${packageJson.dependencies[dep]}`);
  } else {
    console.log(`   ✗ ${dep} - 의존성 없음!`);
    allFilesExist = false;
  }
});

console.log('\n✅ 3. 설정 파일 확인');
const configFiles = ['vite.config.js', 'tailwind.config.js', 'postcss.config.js'];
configFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`   ✓ ${file} 존재`);
  } else {
    console.log(`   ✗ ${file} 없음!`);
    allFilesExist = false;
  }
});

console.log('\n✅ 4. 소스 코드 기본 검증');
const sourceFiles = [
  'src/App.jsx',
  'src/pages/Home.jsx',
  'src/pages/Create.jsx',
  'src/pages/Countdown.jsx'
];

sourceFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('export default') || content.includes('export')) {
    console.log(`   ✓ ${file} - export 확인`);
  } else {
    console.log(`   ⚠ ${file} - export 없음`);
  }
  
  // React import 확인
  if (content.includes('import') && content.includes('react')) {
    console.log(`   ✓ ${file} - React import 확인`);
  }
});

console.log('\n📊 테스트 결과 요약:');
if (allFilesExist) {
  console.log('✅ 모든 필수 파일이 존재합니다!');
  console.log('✅ 프로젝트 구조가 올바릅니다!');
  console.log('\n🌐 브라우저에서 http://localhost:5173 접속하여 실제 기능을 테스트하세요!');
} else {
  console.log('⚠️  일부 파일이 누락되었습니다. 위의 목록을 확인하세요.');
}

console.log('\n✨ 테스트 완료!');

