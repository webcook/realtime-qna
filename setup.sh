#!/bin/bash

# Realtime Q&A 자동 설정 스크립트

echo "🚀 Realtime Q&A 설정을 시작합니다..."
echo ""

# 1. Supabase 정보 입력
echo "📝 Supabase 프로젝트 정보를 입력하세요"
echo "   (https://supabase.com/dashboard > 프로젝트 선택 > Settings > API)"
echo ""

# Project URL 입력
read -p "🔗 Project URL을 입력하세요 (예: https://xxx.supabase.co): " SUPABASE_URL

# Anon Key 입력
read -p "🔑 Anon Key를 입력하세요 (eyJ로 시작): " ANON_KEY

# .env.local 파일 생성
echo ""
echo "⚙️  .env.local 파일을 생성합니다..."
cat > .env.local << EOF
# Supabase 설정
VITE_SUPABASE_URL=$SUPABASE_URL
VITE_SUPABASE_ANON_KEY=$ANON_KEY
EOF

echo "✅ .env.local 파일이 생성되었습니다!"
echo ""

# 2. 마이그레이션 파일 복사
echo "📋 데이터베이스 마이그레이션 SQL을 복사합니다..."
if command -v pbcopy &> /dev/null; then
    cat supabase/migrations/00_all_migrations.sql | pbcopy
    echo "✅ SQL이 클립보드에 복사되었습니다!"
    echo ""
    echo "📌 다음 단계:"
    echo "   1. Supabase Dashboard > SQL Editor 열기"
    echo "   2. Cmd+V로 붙여넣기"
    echo "   3. Run 버튼 클릭"
    echo ""
else
    echo "⚠️  클립보드 복사를 지원하지 않습니다."
    echo "   supabase/migrations/00_all_migrations.sql 파일을 직접 복사하세요."
    echo ""
fi

# 3. 개발 서버 시작 안내
echo "🎯 설정이 완료되었습니다!"
echo ""
echo "다음 명령어로 개발 서버를 시작하세요:"
echo "   npm run dev"
echo ""
echo "브라우저에서 http://localhost:5173 을 열어서 테스트하세요!"


