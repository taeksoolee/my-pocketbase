## 이미지 빌드 (Dockerfile)
```sh
docker build -t my-pb .
```

## 컨테이너 실행

```sh
docker run -d \
  -p 7777:8080 \
  -v $(pwd)/pb_data:/pb/pb_data \
  --name pocketbase-app \
  my-pb

# 확인
docker ps
# {id}   my-pb     "/pb/pocketbase serv…"   About a minute ago   Up About a minute   0.0.0.0:7777->8080/tcp   pocketbase-app
```

## pocketbase superuser 계정 생성
```sh
# 실행 중인 도커 컨테이너 안에서 관리자 생성 명령 실행
docker exec -it pocketbase-app /pb/pocketbase superuser create test@example.com password123
```

## migrate
```sh
pocketbase migrate create "create_posts_table" # migrate 이름 지정
```

### TIP
- 어드민 UI에서 테이블을 만들면 Go 코드가 자동으로 생성되게 할 수 있습니다.

  1. 어드민 UI(/_/) 접속

  2. Settings > Migrations 메뉴로 이동

  3. "Controls" 섹션에서 **"Auto creation"**을 활성화(On) 합니다.

  4. 이제 UI에서 테이블을 만들거나 필드를 수정할 때마다, 포켓베이스가 알아서 migrations 폴더에 Go 코드를 생성해 줍니다.


## Frontend

### 프로젝트 생성 (ts)
```sh
pnpm create vite my-pb-app --template vanilla-ts
```

### pocketbase 설치
```sh
pnpm add pocketbase
```

### typegen
```sh

pnpm add -D pocketbase-typegen # type 생성 모듈

# run
pnpm pocketbase-typegen --db ../pb_data/data.db --out ./src/pocketbase-types.ts

# --db 대신 --url과 관리자 계정 정보를 사용합니다.
pnpm pocketbase-typegen --url http://127.0.0.1:7777 --email test@example.com --password password123 --out ./src/pocketbase-types.ts
```

### ❌ 트러블 슈팅
- Error: Could not locate the bindings file. Tried:
```sh

npm rebuild # 꼬인 sqlite 를 다시 빌드한다.
```

- Collection Type Error - enum, namespace 같은 runtime 코드가 type 코드에 들어갈때 발생
  - tsconfig에 erasableSyntaxOnly 를 false로 변경한다.
  - [참고자료](https://velog.io/@bo-like-chicken/erasableSyntaxOnly%EB%A5%BC-%EC%95%8C%EC%95%84%EB%B3%B4%EB%A9%B0-%EB%90%98%EC%A7%9A%EC%96%B4%EB%B3%B8-TypeScript)
