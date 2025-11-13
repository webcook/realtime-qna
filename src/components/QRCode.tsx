import { QRCodeSVG } from 'qrcode.react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface QRCodeProps {
  url: string
  sessionCode: string
}

export default function QRCode({ url, sessionCode }: QRCodeProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      alert('URL이 클립보드에 복사되었습니다!')
    } catch (error) {
      console.error('복사 실패:', error)
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <QRCodeSVG value={url} size={200} level="H" />
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">세션 코드</p>
            <p className="text-3xl font-bold font-mono tracking-wider text-blue-600">
              {sessionCode}
            </p>
          </div>

          <div className="w-full space-y-2">
            <Button
              onClick={handleCopy}
              variant="outline"
              className="w-full"
            >
              URL 복사
            </Button>
            <p className="text-xs text-gray-500 text-center break-all px-2">
              {url}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


