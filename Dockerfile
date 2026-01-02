# 1. 가벼운 리눅스 이미지 사용
FROM alpine:latest

# 2. 필수 도구 설치 (unzip, ca-certificates 등)
RUN apk add --no-cache \
    unzip \
    ca-certificates

# 3. PocketBase 버전 설정 (원하는 버전으로 변경 가능)
ENV PB_VERSION=0.35.0

# 4. CPU 아키텍처에 맞춰 PocketBase 다운로드 및 압축 해제
# (도커 빌드 시 자동으로 해당 OS/CPU용 파일을 가져옵니다)
ADD https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip /tmp/pb.zip
RUN unzip /tmp/pb.zip -d /pb/

# 5. 데이터가 저장될 폴더 생성
VOLUME /pb/pb_data

# 6. 포트 노출
EXPOSE 8080

# 7. 실행 명령 (0.0.0.0으로 열어야 도커 외부에서 접속 가능)
CMD ["/pb/pocketbase", "serve", "--http=0.0.0.0:8080"]