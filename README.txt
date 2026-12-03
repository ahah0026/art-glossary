ART GLOSSARY - 첫 번째 버전

구성 파일:
- index.html: 앱 화면
- style.css: 디자인
- app.js: 검색, 즐겨찾기, 개인 용어 추가
- data.js: 기본 용어 데이터
- manifest.json: 홈 화면 설치 정보
- service-worker.js: 오프라인 캐시
- icon-192.png / icon-512.png: 앱 아이콘

배포:
모든 파일을 GitHub 저장소의 최상위 폴더(root)에 업로드하고
Settings > Pages > Deploy from a branch > main / (root) > Save
순서로 GitHub Pages를 활성화하세요.

중요:
이 버전은 브라우저 localStorage에 개인 용어와 즐겨찾기를 저장합니다.
브라우저 데이터 삭제 시 개인 저장 데이터가 사라질 수 있습니다.
AI API는 아직 연결되지 않았습니다.
