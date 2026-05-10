const express = require('express');
const app = express();
const PORT = 3000;

// 정적 파일(HTML, CSS 등)을 담을 폴더 지정
app.use(express.static('public'));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('야구 승패 예측 서버가 준비되었습니다!');
});

app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});