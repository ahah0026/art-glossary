# ART GLOSSARY 6.0 — 소장품 재료·기법 확장판

## 설치 / 갱신
이 ZIP의 최상위 파일 전체를 기존 GitHub Pages 저장소 **ahah0026/art-glossary** 최상위(main 브랜치)에 덮어 업로드합니다. ZIP 자체가 아니라 압축을 푼 파일을 업로드합니다. 기존 홈 화면 아이콘은 새로 만들 필요가 없습니다. Pages 배포가 끝난 후 Safari에서 앱 페이지를 새로고침해 하단 VERSION 6.0과 전체 1545 TERMS를 확인하세요. 필터·즐겨찾기·검색이 꺼진 초기 전체 화면에서 1545개입니다.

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
- 기존 청록 아이콘·디자인 유지. 정렬/랜덤 버튼 복구, 관련어 연결, 별칭, 기관별 실무 참고 표시, 오프라인 캐시 보완.
- 기관별 표기 차이는 보편적인 정의와 구분하여 별도로 기술.

## 참고자료
1. 서울시립미술관, 《서울시립미술관 소장품 기술 지침》, 2026 개정판, ISBN 979-11-93372-54-8.
2. 국립현대미술관, 《국립현대미술관 소장품 기본정보 기술지침》, 2022, ISBN 978-89-6303-341-9.
   - [국현 미술은행 게시본](https://www.artbank.go.kr/data/purchase/2026/02/09/20260209042632337379.pdf)
   - [국현 원래 제공 주소](https://www.mmca.go.kr/upload/research/mmcapublication_230113.pdf)

신규 정의·가상 예시는 위 지침을 참고하여 사전용으로 직접 작성했습니다. 직접 등장하는 명칭과 이를 이해하기 위한 연관 개념을 함께 포함합니다. 각 기관의 실제 최신 내부 업무 지침이나 작가의 제작 기록을 대체하지 않습니다. 이 앱은 두 기관의 공식 사전이 아닙니다.

## 5.0 테스트 검색어
로마네스크, 고딕, 도리스 양식, 펜던티브, 매너리즘, 아르누보, 신인상주의, 카라바조주의, 바니타스, 트롱프뢰유, 파토스 공식, 예술의지, 시대의 눈, 단색화, 간다라, 상감청자, 진경산수화, 베닌 청동작품.

## 기존 용어 테스트 검색어
데콜라주, 다이 트랜스퍼 프린트, 디아섹, 검 바이크로메이트, 디지털 젤라틴 실버 프린트, 수묵담채, 분체도장, 사후 주조, 에디션 미상, 가변설치, E.A.

새 버전 표시가 보이지 않는 경우 앱을 삭제하기보다 먼저 Safari에서 접속해 새로고침하고 배포 완료 여부를 확인하세요. 즐겨찾기 보존을 위해 사이트 데이터 삭제는 권하지 않습니다.
