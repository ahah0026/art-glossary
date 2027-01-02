# ART GLOSSARY 8.1 — 분류 통합 및 재점검

## 설치·업데이트
압축을 푼 최상위 파일 11개를 기존 GitHub Pages 저장소 **ahah0026/art-glossary** 최상위(main 브랜치)에 덮어 업로드합니다. ZIP 자체가 아니라 압축을 푼 파일을 업로드하세요. Pages 배포 후 Safari 새로고침으로 VERSION 8.1 확인. 기존 홈 화면 아이콘과 즐겨찾기는 유지됩니다.

## 8.1 변경 사항
- 대분류 7개 → 5개: 재료 554개 · 기법 477개 · 매체 154개 · 미술사 404개 · 작품 348개. 전체 1,937개 용어 유지.
- 조형·에디션·작품기술을 ‘작품’으로 통합. 기존 분류에 해당하는 보조 태그를 상세 화면에서 누르거나 검색할 수 있습니다. 분류 자체가 잘못됐던 항목은 정의에 맞는 분류로 옮겼습니다.
- 전체 항목의 표제어를 검토하고, 경계 사례는 기존 뜻풀이를 기준으로 재점검해 **137개** 항목을 단순 통합과 별도로 재분류했습니다.
- 기준: 재료(물질·지지체·물성), 기법(제작·표현·보존처리 방법 및 제작 도구), 매체(예술 분야·결과물 형식·기록 매체), 미술사(시대·양식·사조·이론), 작품(조형 구조·에디션·작품기록·소장 및 전시·보존 상태).
- 보조 태그: 조형 120개, 에디션 39개, 작품기술 213개. 제작 도구 및 장비에는 ‘도구·장비’ 태그를 추가했습니다.
- 보존 태그 274개, 상태조사 태그 78개, 7개 기관 실제 소장품 표기 3,575개와 뜻풀이·ID·별칭·참고자료는 이전 버전 그대로 유지합니다.
- 하나의 용어가 여러 영역에 걸치는 경우, 기존 정의에 따른 대표 분류를 지정하는 이 앱의 편집 기준이며 국제 표준 분류를 채택했다는 의미는 아닙니다.

## 8.0 업데이트
- 기존 1,675개 용어의 ID와 저장 키 및 실제 소장품 사례 1,634개 유지. 신규 262개(보존 관련 210개, 소장품 재료·기법·매체·에디션 관련 52개)로 총 1,937개.
- 기존 대분류 7개(재료·기법·매체·조형·미술사·에디션·작품기술)는 유지. 보존 관련 274개 용어에는 보조 태그를 부여하고 상세 화면의 태그를 누르면 해당 태그 검색으로 이동. 기존 일부 용어의 분류를 의미에 맞게 조정(예: 상태조사서·균열망·예방보존은 작품기술, 보존처리는 기법). 기존 ID와 즐겨찾기 유지.
- 보조 태그: 보존, 상태조사, 보존재료, 열화 원리, 구조·지지, 보존윤리, 보존처리, 조사·분석, 예방보존, 보존기록, 미디어 보존. 태그와 미술관 이름의 정확 일치는 관련 용어 검색으로 동작하며 일반 표제어·별칭 검색을 보존.
- 실제 소장품 표기: 기존 MoMA·The Met·Getty에 Tate·Cleveland Museum of Art·National Gallery of Art·Art Institute of Chicago 추가. 실제 사례 1,941개 추가하여 995개 용어에서 총 3,575개 링크를 제공. 사례가 없는 보존 개념에는 일반적인 활용 예·관련 공개 참고자료를 별도로 표시하며 실제 작품 기록으로 가장하지 않는다.
- 7.2 디자인, 폰트, 아이콘, 랜덤순, 50개씩 페이지 이동, 가나다순·ABC순, 즐겨찾기 및 오프라인 기능 유지. 홈페이지 대분류 탭 및 레이아웃 변경 없음.
- 검색 예시: 보존, 상태조사, 예방보존, 미디어 보존, 파랄로이드 B-72, 식초 증후군, 박락, 취화, 가소제 이행, XRF, 보존용 마스터, 무결성 검사, 테이트, 시카고 미술관, 클리블랜드 미술관, 미국 국립미술관, 흑연, 젤라틴 실버 프린트, 검 템페라, 스텀핑, 체르칼 뷔텐지.
- 소장품 사례는 영어 원문의 공백과 줄바꿈만 정리한 공식 데이터 필드의 표기를 사용. 발췌한 재료·기법 표기의 등장 여부에 따른 연결로, 재료 판별이나 공식 번역을 보증하지 않는다. 현재 소장품 웹페이지 표기는 원문 데이터 갱신에 따라 달라질 수 있다. 보존 설명은 전문가의 실제 처리 지침이 아니다.

- 검증: 8,526개 표제어·별칭 질의 및 7개 대분류 검색, 3,575개 소장품 주소 형식과 신규 1,941개 사례의 공개 원본 레코드 대조, 보조 태그와 기관명 검색을 확인했다. Chromium에서 전체 39페이지/1,937개 중복 없는 탐색, 즐겨찾기·기존 7.2 캐시 교체, 오프라인 재실행, 화면 확대, 목록·보존 상세·7기관 표시 상세 axe-core 자동 검사 규칙 위반 0건을 확인했다. 실제 iOS Safari/VoiceOver 수동 감사나 모두의 실시간 외부 링크 검증은 아니다.

## 8.0 분석한 공개 소장품 데이터
작업일 2027-01-02에 아래 공식 자료 파일의 전체 행을 읽고 재료·기법 필드를 집계했다. 미국 국립미술관은 수집된 비가상 작품, 시카고는 제적 표시가 없는 작품 중 표기가 있는 행을 대상으로 했다. 중복 문자열은 기관별로 합쳐 대표 작품을 선별했다. 각 행은 데이터 기록 수이며 고유 사전 개념 수가 아니다.

| 기관 | 읽은 전체 기록 | 연결 가능한 재료 표기 기록 | 고유 표기 | 신규 사례 |
|---|---:|---:|---:|---:|
| Tate | 69,201 | 62,817 | 3,399 | 240 |
| Cleveland Museum of Art | 68,834 | 68,802 | 10,983 | 572 |
| National Gallery of Art | 146,644 | 145,073 | 23,752 | 444 |
| Art Institute of Chicago | 140,380 | 132,604 | 38,741 | 685 |
| 합계 | 425,059 | 409,296 | 76,875 | 1,941 |

출처 및 추출 범위:
- [Tate Collection 공식 저장소](https://github.com/tategallery/collection) / [artwork_data.csv](https://github.com/tategallery/collection/blob/master/artwork_data.csv)의 medium, id, url. CC0. 2014년 10월 이후 갱신되지 않은 역사적 공개 스냅샷.
- [Cleveland Museum of Art 공식 Open Access](https://www.clevelandart.org/open-access-api) / [GitHub 데이터](https://github.com/ClevelandMuseumArt/openaccess)의 data.csv, technique, id, url. CC0.
- [National Gallery of Art Open Data](https://github.com/NationalGalleryOfArt/opendata) / [objects.csv](https://github.com/NationalGalleryOfArt/opendata/blob/main/data/objects.csv)의 medium, objectid. CC0. 구 작품 상세 주소 양식(art-object-page.번호.html)을 사용하며 현 주소로의 표본 리디렉션을 확인했다.
- [Art Institute of Chicago API 데이터 저장소](https://github.com/art-institute-of-chicago/api-data)에서 안내하는 [공식 Hugging Face 데이터 내보내기](https://huggingface.co/datasets/art-institute-of-chicago/api-data)의 artworks.parquet, medium_display, id. 작품 링크는 작품 ID 기반. 이 작업 환경에서 시카고 사이트의 직접 요청은 403을 반환하여 해당 상세 링크의 개별 실시간 열람은 확인하지 못했다.
- 복합 재료 표기에서 동의어 또는 독립 재료·기법 이름이 일치하는 경우를 우선 선택했으며, 불명확한 표기와 확인된 부정확 후보를 제외했다. 모든 개별 페이지의 실시간 링크 검증 및 모든 용어-작품의 전문가 감수를 의미하지는 않는다. V&A·하버드 등은 이번 배포분의 실제 소장품 기관에 포함되지 않는다.
- 이 배포에는 원본 데이터 파일, 인물 정보의 별도 사전, 작품 이미지 및 보존자료 원문 전문을 포함하지 않았다.

## 8.0 보존 용어 연구 자료
- [CCI: Condition Reporting – Paintings. Part III: Glossary](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/condition-reporting-paintings-glossary.html), [Part II: Examination Techniques and a Checklist](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/condition-reporting-paintings-examination-techniques.html), [Preventive conservation guidelines for collections](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections.html).
- [National Gallery of Art Technical Glossary](https://www.nga.gov/research/publications/technical-glossary).
- [Getty Conservation Institute modern and contemporary art](https://www.getty.edu/conservation-institute/collections/modern-and-contemporary-art/), [Technical Studies](https://www.getty.edu/conservation-institute/science/technical-studies/), [Modern Paints](https://www.getty.edu/projects/modern-paints/).
- [ICOM-CC Terminology for Conservation (2008)](https://www.icom-cc.org/en/terminology-for-conservation).
- [CAMEO](https://cameo.mfa.org/), [MFA Boston Scientific Research Laboratory](https://www.mfa.org/collections/conservation/division_scientificresearchlab).
- Tate·MoMA·SFMOMA·New Art Trust 공동 프로젝트 [Matters in Media Art](https://mattersinmediaart.org/about.html): [수집](https://mattersinmediaart.org/acquiring-time-based-media-art.html), [기록](https://mattersinmediaart.org/assessing-time-based-media-art.html), [대여](https://mattersinmediaart.org/lending-time-based-media.html). 검색에 공개된 자료를 활용했으며 전체 사이트 일괄 다운로드는 하지 않았다. [NDSA Levels of Digital Preservation](https://www.ndsa.org/publications/levels-of-digital-preservation/).
- 공개 자료에 있는 개념과 일반 전문 지식을 바탕으로 독자적인 한국어 설명을 작성했으며, 특정 기관의 공식 정의나 공식 번역이 아니다. 상세에 표시하는 관련 공개 참고자료는 개념 또는 분야에 관한 추가 읽을거리다.


## 7.2 업데이트
- 7.0의 편집형 디자인을 복원했다. 여백, 얇은 구분선, 세리프 제목, 원형 별 버튼, 가로 분류 탭과 간결한 정렬·랜덤 버튼을 유지한다. 7.1의 화면을 크게 차지하던 글자 크기 선택 UI는 제거하고 시스템/브라우저의 확대를 허용한다.
- 기본 정렬은 랜덤순. 앱 새로고침/새 로드마다 기본 순서를 셔플하며, 기기 저장이 가능한 환경이라면 직전 첫 번째 용어와 같은 항목으로 시작하지 않도록 한다. 한 번 정해진 순서는 검색·분류·페이지 이동·상세 열고 닫기·즐겨찾기 변경 시 유지된다. 정렬은 랜덤순 → 가나다순 → ABC순으로 순환하며, 다시 랜덤순을 선택하면 새 순서로 섞는다. 검색 결과는 이전과 동일한 표제어·별칭·본문 일치 우선순위를 유지한다.
- 전체 용어 1,675개를 중복 없이 50개씩 탐색. 상단과 하단에 이전·다음 버튼을 유지했다. 마지막 페이지는 25개.
- 아이콘과 용어 데이터 및 기존 즐겨찾기 저장 키는 변경하지 않았다. 접근성의 포커스 이동·복귀, 상태 알림, 명확한 보조기기 이름, 키보드 조작, 실제 오프라인 상태 확인은 유지한다.
- 오프라인에서도 기존 제목과 영문 서체를 사용할 수 있도록 기존 DM Sans 및 Noto Serif KR의 필요한 WOFF2 서브셋을 style.css에 포함했다. 글꼴은 SIL Open Font License로 배포되며 원본 라이선스는 style.css 끝에 기재되어 있다. 사용된 헤딩 한글 외 글리프에 대해서는 시스템 글꼴 폴백을 사용한다.

- 검증: 실제 Chromium에서 34페이지 전체 1,675개를 중복 없이 표시하고 첫 용어 연속 반복 방지, 검색·정렬·즐겨찾기·키보드 조작 및 오프라인 재실행을 확인했다. 7.1에서 7.2로 갱신 시 캐시 교체 및 즐겨찾기 유지도 검증했다. 목록·상세 화면 axe-core 자동 검사 위반 0건, 320~768 CSS px 화면과 320px에서 200% 글자 크기 확대 시 가로 넘침 없음. 실제 iOS Safari 및 VoiceOver의 수동 감사 결과는 아니다.

## 7.1 개선 내용 이력 (7.2에서는 시각 디자인과 글자 크기 선택 UI 변경)
- 단일 H1과 목록·상세 H2, 상세 구역 H3의 논리적 제목 위계. 검색·정렬·글자 크기에 명시적인 이름을 제공. 장식 기호는 보조기기에 전달되지 않으며, 분류 및 즐겨찾기 선택 상태를 표시한다.
- 모든 기본 조작을 키보드로 사용 가능하도록 네이티브 버튼·입력·선택 컨트롤을 사용. 첫 탭으로 검색 영역 건너뛰기, 검색 Enter로 결과 제목 이동, 상세 열기·관련 용어 이동 시 제목 포커스, 목록으로 돌아갈 때 이전 항목 또는 랜덤 버튼에 포커스 복귀, 상세 화면 Esc 닫기. 저장·복사 시 버튼 포커스 유지.
- 검색 결과 수·빈 결과·페이지 이동·즐겨찾기 저장·복사 상태를 상태 메시지로 알림. 한글 조합 입력을 지원하고 입력 중 과도한 알림을 지연 처리한다. 실제 소장품 링크는 기관명과 새 탭 여부를 표시한다.
- 글자 크기 100%, 125%, 150%, 200%를 직접 설정할 수 있으며 같은 기기와 사이트에서 설정을 저장한다. 기본 글자 크기는 시스템 기본값을 따르며, 확대와 작은 화면에서 가로 스크롤을 줄이도록 자동 줄바꿈한다. 고정 헤더를 없애고 주요 조작 대상은 최소 44 CSS px 높이를 확보한다.
- 청록색·종이색 배경을 유지하며 대비를 강화. 외부 웹폰트 없이 기기의 시스템 글꼴을 사용한다. 선택 상태는 색 이외에 표시 및 보조기기 상태로 구분한다.
- 전체 1,675개 용어는 모두 검색 가능하며 한 페이지에 50개씩 제공한다. 기존 즐겨찾기 키, 모든 데이터·ID, 기존 공개 사례 링크 및 아이콘을 그대로 유지한다. 랜덤 용어는 전체 사전에서 선택한다.
- 오프라인 상태는 고정 문구가 아니라 서비스워커에 현재 버전의 필수 파일 캐시 상태를 조회해 표시한다. 실제 소장품 외부 링크는 인터넷 연결이 필요하다. 버전별 핵심 자산 URL을 부여해 갱신 시 서로 다른 버전의 파일이 섞이는 위험을 줄인다.
- 검증: Chromium 실제 실행 환경에서 목록 및 상세 화면의 axe-core WCAG A/AA 자동 검사(검사된 규칙 위반 0건), 320~1024 CSS px 폭 및 100~200% 앱 글자 크기 레이아웃, 키보드 포커스 이동·즐겨찾기·오프라인 재실행 테스트. 전체 데이터의 영문·한글 표제어 및 별칭 7,253개 검색 회귀 검증. 실제 iOS VoiceOver·Safari에서의 종합 수동 감사나 모든 WCAG 기준의 완전한 검증을 의미하지는 않는다.
- 편집 설계 기준: [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) 및 [WAI Reflow 안내](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

## 7.0 업데이트
- 기존 1,545개 항목의 ID와 즐겨찾기 저장 키를 보존하고 신규 130개(재료 73, 기법 53, 매체 4)를 추가하여 총 1,675개.
- Getty 공식 Museum Collection Linked Open Data SPARQL에서 작품 웹페이지가 연결된 Materials Description을 조회. 2027-01-02 기준 재료·기법 원문 문자열 3,359가지 및 문자열별 서로 다른 작품 수 합계 168,422건(동일 작품이 서로 다른 표기를 갖는 경우 연결을 각각 계산). 전체 컬렉션 중 실제 작품 페이지 링크와 Materials Description이 있는 조회 범위이며, 전체 소장품 수나 고유 사전 표제어 수가 아님.
- Getty 실제 표기를 신규 130개, 기존 228개 용어에 연결하여 Getty 사례 358개 추가. 3개 기관의 사례를 합해 914개 용어에서 실제 소장품 정보 링크 1,634건을 제공.
- 역사적 사진 인화, 사진제판, 채색 필사본 및 제본, 스테인드글라스, 도자, 금속합금·보석·석재, 가구 및 목재 재료를 집중 확장. 기존 용어의 검색 별칭도 37개 추가.
- 작품 기록 참고는 독자 편집한 일반 설명으로 정리. 기관별 고유 표준이 아닌 일반적인 개념을 제공하며 실제 제작 기록 확인을 권장한다.
- 기존 검색·관련어·즐겨찾기·청록 아이콘 및 오프라인 기능 유지. 실제 소장품 표기는 오프라인에서도 열람 가능하지만 외부 작품 페이지에 접속하려면 인터넷 연결 필요.
- 검색 예시: 페로타이핑, 포토제닉 드로잉, 콜로디온 프린트, 클리셰 베르, 헬리오타이프, 우드버리그라비어, 셸 골드, 파치먼트, 라티모, 플래시드 글라스, 실버 스테인, 빌롱, 스칼리올라, 샤그린, 베르니 마르탱.

## 7.0 공개 데이터 및 편집 참고
- [Getty Museum Collection](https://www.getty.edu/art/collection/) · [Getty Museum Collection Linked Open Data API](https://data.getty.edu/museum/collection/docs/) · [SPARQL endpoint](https://data.getty.edu/museum/collection/sparql).
- 조회 조건: Materials Description (AAT 300435429), 작품 웹페이지(https://www.getty.edu/art/collection/object/...)가 있는 작품. 재료·기법의 원문은 공백과 줄바꿈만 정리했으며, 출처 링크는 해당 Getty 기록의 객체 페이지이다. 해당 표기가 특정 기법의 공식 번역이나 전체 정의라는 의미는 아니다.
- [Getty Research Institute Art & Architecture Thesaurus](https://www.getty.edu/research/tools/vocabularies/aat/) · [Getty Conservation Institute, Collodion on Paper](https://www.getty.edu/publications-reports/item/2K7KZX) · [Collotype](https://www.getty.edu/publications-reports/item/2K7KZY).
- 사진제판 희귀 용어의 추가 참고: [Project Fotografie 사진용어 자료](https://www.sbhk.nl/source/documents/PhotographyTerms.pdf) · [The Art of the Photogravure 용어집](https://photogravure.com/glossary/).
- 뜻풀이는 자료의 표기와 일반적인 개념을 바탕으로 한국어로 독자 작성했다. 원문 설명 본문이나 이미지, 전체 데이터 파일을 앱에 수록하지 않았다. 미술관의 공식 사전이나 표준 번역이 아니다.

## 6.0 신규 내용
- 기존 1,102개 용어 및 ID, 뜻풀이, 기존 별칭, 즐겨찾기 저장 키 보존. 신규 443개(재료 256, 기법 143, 매체 30, 조형 12, 작품기술 2) 추가해 총 1,545개.
- MoMA와 The Met의 공식 공개 데이터 파일(CSV)을 다운로드하고 전체 기록의 Medium 필드를 분석했다. MoMA 161,080건 / 비어 있지 않은 Medium 152,385건, The Met 504,020건 / 비어 있지 않은 Medium 496,770건. 합계 665,100건 / 비어 있지 않은 Medium 649,155건(미상·미기재 표기 1,661건 포함; 용어 사례 선정에는 사용하지 않음).
- 공백 등을 정리한 원문 Medium 고유 문자열 수: MoMA 23,012개, The Met 67,257개(각 기관 내 중복 제거; 미상 등 표기 포함). 이 수치는 사전 개념 개수가 아니며 복수 재료·문장·같은 기법의 여러 표기가 포함된다.
- 공식 Medium 표기에서 확인한 신규 개념을 선별하여 한국어 표제·영문 명칭·독자 작성 뜻풀이·관련 용어를 추가했다. 단순 조합 또는 정보 불명 표기는 독립 개념으로 무분별하게 만들지 않았다.
- 기존 336개 용어에도 실제 소장품 사례를 연결했다. 총 779개 항목에서 1,276개의 기관별 실제 표기와 작품 정보 링크를 제공한다. 기존 항목에 새 검색 별칭도 61개 추가했다.
- 실제 작품의 Medium은 해당 CSV 기록의 원문 표기이며 정리 과정에서 공백·줄바꿈만 표준화했다. 복합재료가 포함된 한 사례가 해당 용어의 전체 정의나 공식 번역을 뜻하지 않는다. 현재 웹사이트 표기는 데이터 갱신에 따라 다를 수 있다. 앱은 공식 사전이나 기관의 표준 번역이 아니다.
- 청록색 아이콘, 기존 분류, 저장된 즐겨찾기, 오프라인 지원, 일반화된 하단 안내 유지. 새 사례는 오프라인에서 읽히며 작품 링크만 인터넷 연결 필요.

## 6.0 참고 데이터
- [MoMA 소장품 검색](https://www.moma.org/collection/) · [MoMA 공식 공개 소장품 데이터 저장소](https://github.com/MuseumofModernArt/collection) · [Artworks.csv](https://github.com/MuseumofModernArt/collection/blob/main/Artworks.csv).
- [The Met 소장품 검색](https://www.metmuseum.org/ko/art/collection/search) · [The Met 공식 공개 소장품 데이터 저장소](https://github.com/metmuseum/openaccess) · [MetObjects.csv](https://github.com/metmuseum/openaccess/blob/master/MetObjects.csv) · [공개 데이터 정책](https://www.metmuseum.org/policies/image-resources).
- 사용자의 작업일 2027-01-02에 다운로드한 파일 기준. MoMA CSV SHA-256: fa2aeabc48644f6a0afb3efd1b2e2be93691d80936dc505ed77bec1c87007f34; The Met CSV SHA-256: efa7b5a4036bac0d28d416f749d144c635a9fe81fee4c61c94e3670ed8031329. 데이터 원문 전체는 앱에 포함하지 않았다.
- 검색 테스트 예시: 콜로타이프, 우드버리타이프, 칼로타이프, 카브로 프린트, 셀레늄 조색, 마그나, 스톤페이스트, 샹르베, 파드베르, 르푸세, 라피아, 보빈 레이스, 모델링 페이스트, PMMA, 폴리메틸메타크릴레이트, 온체인 아트, 슈퍼 8 필름.

## 5.0 유지 내용
- 4.0의 702개 용어, ID, 정의, 별칭, 관련 용어 데이터를 그대로 유지하고 신규 400개를 추가하여 총 1,102개.
- 신규 항목: 미술사 345개, 조형(건축 구조·양식) 55개. 인물 분류나 개별 작가·미술사학자 항목은 추가하지 않음.
- 고대–중세–르네상스–근현대의 미술사, 세계 여러 지역 미술, 도상학·회화 장르, 비평 및 미술사 방법론 포함.
- 영문·한국어 표제 및 별칭 검색, 관련 용어 이동. 검색용 정규화 인덱스를 한 번 계산하고 표제어 완전 일치를 우선 표시.
- 청록색 아이콘·기존 디자인·즐겨찾기 저장 키·오프라인 지원 유지.

## 5.0 편집 참고 범위
- E. H. Gombrich, *The Story of Art*, 16th ed. (Phaidon, 1995): [공개 목차 및 대표 검색어](https://books.google.com/books/about/The_Story_of_Art_16th_Edition.html?id=rJFUAAAAMAAJ).
- Fred S. Kleiner, *Gardner's Art Through the Ages: A Global History*, 16th ed.: [출판사 공개 목차](https://www.cengage.com/c/gardner-s-art-through-the-ages-a-global-history-16e-kleiner/9781337630702PF).
- Marilyn Stokstad & Michael W. Cothren, *Art History*, 6th ed.: [출판사 공개 목차](https://www.pearson.com/en-us/subject-catalog/p/Stokstad-Art-History-Subscription-6th-Edition/P200000003089/9780134485041).
- Smarthistory, [Reframing Art History](https://smarthistory.org/reframing-art-history/), [공개 용어집](https://smarthistory.org/glossary-2/), [세계미술사 학습 범위](https://smarthistory.org/curated-guide/world-art-history-syllabus/), [르네상스–근현대 유럽 학습 범위](https://smarthistory.org/curated-guide/renaissance-to-the-modern-era-europe-syllabus/). 공개 검색 결과 및 노출된 용어 목록을 참고.
- 유료 상업 교재의 완전한 색인과 본문은 직접 입수하거나 일대일 대조하지 않았다. 공개 자료의 범위를 참고하여 표제어를 독자적으로 선별하고 뜻풀이 및 대표적 학습 사례를 작성했다. 개별 항목의 책별 쪽수나 인용을 의미하지 않는다. 작품명과 용어의 번역 표기는 여러 관행이 있을 수 있다.

## 4.0 유지 내용
- 기존 402개에서 명확한 중복 7개를 통합하고 신규 307개를 추가해 총 702개.
- 기존 즐겨찾기 저장 키 유지 및 중복 ID 매핑.
- 새 '작품기술' 분류 63개.
- 회화·서예·드로잉과 종이, 사진·인화·마운팅, 판화, 조각·설치, 공예, 디자인·건축, 뉴미디어, 작가·작품 정보, 규격·에디션·수집 정보 확장.
- 기존 청록 아이콘·디자인 유지. 정렬/랜덤 버튼 복구, 관련어 연결, 별칭, 일반적인 작품 기록 참고 표시, 오프라인 캐시 보완.
- 작품 기술과 재료·기법의 일반적인 개념을 구분하여 정리.

## 편집 원칙
- 뜻풀이와 작품 기록 참고는 ART GLOSSARY에서 독자적으로 정리한 일반적인 설명입니다. 특정 기관의 내부 기준이나 공식 분류를 제시하지 않습니다.
- 정확한 재료·기법, 치수 및 수집 정보는 각 작품의 증빙 기록을 확인하세요.

## 5.0 테스트 검색어
로마네스크, 고딕, 도리스 양식, 펜던티브, 매너리즘, 아르누보, 신인상주의, 카라바조주의, 바니타스, 트롱프뢰유, 파토스 공식, 예술의지, 시대의 눈, 단색화, 간다라, 상감청자, 진경산수화, 베닌 청동작품.

## 기존 용어 테스트 검색어
데콜라주, 다이 트랜스퍼 프린트, 디아섹, 검 바이크로메이트, 디지털 젤라틴 실버 프린트, 수묵담채, 분체도장, 사후 주조, 에디션 미상, 가변설치, E.A.

새 버전 표시가 보이지 않는 경우 앱을 삭제하기보다 먼저 Safari에서 접속해 새로고침하고 배포 완료 여부를 확인하세요. 즐겨찾기 보존을 위해 사이트 데이터 삭제는 권하지 않습니다.
