### pocketbase 직접 빌드하기
> 선택사항이며, 이렇게 빌드하면 Dockerfile에서 빌드된 파일 다운로드 하지 않아도 됩니다.

1. 프로젝트 초기화
```sh
go mod init my-pocketbase # go.mod 생성
```

2. Pocketbase 설치
```sh
go get github.com/pocketbase/pocketbase
``` 

3. main.go 작성
```go
package main

import (
	"log"
	"os"
	"strings"

	"github.com/pocketbase/pocketbase"
	"github.com/pocketbase/pocketbase/plugins/ghupdate"
	"github.com/pocketbase/pocketbase/plugins/jsvm"
	"github.com/pocketbase/pocketbase/plugins/migrations"
)

func main() {
	app := pocketbase.New()

	// 1. 마이그레이션 자동 연결 설정
	// 이 설정을 해두면 ./migrations 폴더 안의 Go 파일들이 실행됩니다.
	isGoingToMigrate := strings.HasPrefix(os.Args[1], "migrate")
	migrations.MustRegister(app, app.RootCmd, migrations.Config{
		Automigrate: !isGoingToMigrate, // UI 수정을 자동으로 Go 파일로 만들지 여부
	})

	// 2. 추가 플러그인 (필요시)
	ghupdate.MustRegister(app, app.RootCmd, nil) // 업데이트 체크
	jsvm.MustRegister(app)                       // JS로 훅 작성 가능하게 함

	if err := app.Start(); err != nil {
		log.Fatal(err)
	}
}
```

4. migration 작성

```go
// migrations/1704192000_initial_schema.go
package migrations

import (
	"github.com/pocketbase/pocketbase/daos"
	"github.com/pocketbase/pocketbase/models"
	"github.com/pocketbase/pocketbase/models/schema"
	"github.com/pocketbase/pocketbase/tools/migrations"
)

func init() {
	migrations.Register(func(db daos.QueryExecutor) error {
		dao := daos.New(db)

		// posts 테이블 정의
		collection := &models.Collection{
			Name: "posts",
			Type: models.CollectionTypeBase,
			Schema: schema.NewSchema(
				&schema.SchemaField{
					Name:     "title",
					Type:     schema.FieldTypeText,
					Required: true,
				},
				&schema.SchemaField{
					Name: "content",
					Type: schema.FieldTypeText,
				},
			),
			ListRule:   nil, // nil이면 관리자만 접근 가능, ""이면 누구나 접근 가능
			ViewRule:   nil,
			CreateRule: nil,
			UpdateRule: nil,
			DeleteRule: nil,
		}

		return dao.SaveCollection(collection)
	}, func(db daos.QueryExecutor) error {
		// 롤백: 테이블 삭제
		dao := daos.New(db)
		collection, _ := dao.FindCollectionByNameOrId("posts")
		if collection != nil {
			return dao.DeleteCollection(collection)
		}
		return nil
	})
}
```

5. Dockerfile 수정

```Dockerfile
# 1단계: 빌드 환경
FROM golang:1.21-alpine AS builder
RUN apk add --no-cache gcc musl-dev
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
# SQLite를 사용하므로 CGO_ENABLED=1이 필요합니다.
RUN CGO_ENABLED=1 GOOS=linux go build -o main .

# 2단계: 실행 환경
FROM alpine:latest
RUN apk add --no-cache ca-certificates
WORKDIR /pb
COPY --from=builder /app/main /pb/main
EXPOSE 8080
# 실행 시 'serve' 명령어를 전달합니다.
CMD ["/pb/main", "serve", "--http=0.0.0.0:8080"]
```

6. 실행

```sh
docker run -d \
  -p 7777:8080 \
  -v $(pwd)/pb_data:/pb/pb_data \
  --name pb-app \
  my-custom-pb
```