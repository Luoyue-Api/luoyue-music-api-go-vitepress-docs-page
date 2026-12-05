# 酷狗歌词获取

## 接口地址

`GET / POST` `https://luoyue-api-cf.vincentzyu233.cn/v2/music/kugou/lyric`

## 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| :--- | :--- | :---: | :--- |
| `hash` | `string` | 是 | 酷狗歌曲 Hash |

## 请求示例

```bash
curl "https://luoyue-api-cf.vincentzyu233.cn/v2/music/kugou/lyric?hash=<SONG_HASH>"
```
