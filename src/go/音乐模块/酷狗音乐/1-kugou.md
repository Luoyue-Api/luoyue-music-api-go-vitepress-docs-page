# 酷狗音乐搜索与解析

## 接口地址

`GET / POST` `https://luoyue-api-cf.vincentzyu233.cn/v2/music/kugou`

## 请求示例

- <ApiTester url="https://luoyue-api-cf.vincentzyu233.cn/v2/music/kugou?word=稻香&num=1" />

## 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :---: | :--- |
| `word` | `string` | 否 | 搜索关键词（歌名/歌手），与 `hash` 不能同时为空 |
| `hash` | `string` | 否 | 歌曲文件 Hash，与 `word` 不能同时为空 |
| `num` | `number` | 否 | 选歌序号（默认 `1`） |
| `quality` | `string` | 否 | 音质参数 |
