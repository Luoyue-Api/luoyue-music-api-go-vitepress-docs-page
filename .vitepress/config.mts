import {loadEnv} from 'vitepress'
import {withSidebar} from 'vitepress-sidebar';
import {transformerTwoslash} from '@shikijs/vitepress-twoslash'
import {createFileSystemTypesCache} from '@shikijs/vitepress-twoslash/cache-fs'
import {groupIconMdPlugin} from 'vitepress-plugin-group-icons'
import {withPwa} from "@vite-pwa/vitepress";
// @ts-ignore
import markdownItTaskCheckbox from 'markdown-it-task-checkbox'

const basePath = '/luoyue-music-api-go-vitepress-docs-page/'
const title = "落月API";
const description = "介绍";

// https://vitepress.dev/reference/site-config
export default (({mode}) => {
  const env = loadEnv(mode, process.cwd());
  const cfg = withSidebar({
      lang: 'zh-CN',
      title: title,
      description: description,
      contentProps: {
        ...env
      },
      sitemap: {
        hostname: 'https://luoyue-api-cf.vincentzyu233.cn/'
      },
      metaChunk: true,
      // mpa: true,
      head: [
        ['script', {
          src: 'https://at.alicdn.com/t/c/font_4891400_cfrebzhw43.js',
        }],
        ['script', {
          src: 'https://gcore.jsdelivr.net/npm/oh-my-live2d@0.19.3/dist/index.min.js',//testingcf.jsdelivr.net
          'data-global': 'OML2D'
        }],
        ['script', {
          async: 'async',
          // 记得替换成你的真正的 src
          src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8772090059199613',
          crossorigin: 'anonymous',
        }],
        [
          "link",
          {
            rel: "icon",
            sizes: "16x16",
            href: basePath + "favicon-16x16.ico"
          }
        ],
        [
          "link",
          {
            rel: "shortcut icon",
            href: basePath + "favicon-16x16.ico"
          }
        ],
      ],
      markdown: {
        container: {
          tipLabel: '提示',
          warningLabel: '警告',
          dangerLabel: '危险',
          infoLabel: '信息',
          detailsLabel: '详细信息'
        },
        image: {
          lazyLoading: true
        },
        lineNumbers: true,
        config(md) {
          md.use(groupIconMdPlugin, {
            titleBar: {includeSnippet: true},
          })
            .use(markdownItTaskCheckbox)
        },
        codeTransformers: [
          transformerTwoslash({
            typesCache: createFileSystemTypesCache(),
          })
        ],
        languages: ['js', 'jsx', 'ts', 'tsx']
      },
      themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        logo: "/images/pwa-512x512.png",
        socialLinks: [
          {icon: 'github', link: 'https://github.com/Luoyue-Api/luoyue-music-api-go-vitepress-docs-page'},
          {icon: 'qq', link: basePath + 'go/关于/intro'},
        ],
        nav: [
          {text: '介绍', link: '/go/关于/intro'},
        ],
        search: {
          provider: "local",
          options: {
            miniSearch: {
              options: {
                /* ... */
              },
              searchOptions: {
                /* ... */
              },
            },
            translations: {
              button: {
                buttonText: "搜索文档",
                buttonAriaLabel: "搜索文档",
              },
              modal: {
                noResultsText: "没有找到结果",
                resetButtonTitle: "清除搜索条件",
                footer: {
                  selectText: "选择",
                  navigateText: "切换",
                  closeText: "关闭",
                },
              },
            },
          },
        },

        footer: {
          // message: `<a href="https://beian.miit.gov.cn/" target="_blank">京ICP备20016634号-2</a>`,
          copyright: `版权所有 © 2023-2027 luoyue712 & VincentZyu`,
        },

        docFooter: {
          prev: "上一页",
          next: "下一页",
        },

        // https://vitepress.dev/zh/reference/default-theme-config#outline
        outline: {
          level: [2, 3],
          label: "页面导航",
        },

        editLink: {
          pattern: 'https://github.com/Luoyue-Api/luoyue-music-api-go-vitepress-docs-page/edit/main/src/:path'
        },

        lastUpdated: {
          text: "最后更新于",
          formatOptions: {
            dateStyle: "short", // full
            timeStyle: "medium", // medium
            hourCycle: "h24"
          },
        },

        langMenuLabel: "多语言",
        returnToTopLabel: "回到顶部",
        sidebarMenuLabel: "菜单",
        darkModeSwitchLabel: "主题",
        lightModeSwitchTitle: "切换到浅色模式",
        darkModeSwitchTitle: "切换到深色模式",
      },
      outDir: 'dist',
      srcDir: 'src',
      cacheDir: '.cache',
      base: basePath,
      vite: {
        configFile: './vite.config.mts'
      },
      pwa: {
        devOptions: {
          enabled: true,
          suppressWarnings: true,
          type: 'module',
          navigateFallback: '/',
          resolveTempFolder: () => 'dev-dist'
        },
        mode: env.VITE_APP_MODE || 'development',
        base: basePath,
        outDir: "../dist", // 输出目录
        registerType: "autoUpdate", // 注册类型为自动更新
        includeManifestIcons: false, // 不包含清单图标
        display: "fullscreen",
        manifest: {
          id: "1", // 清单 ID
          name: title, // 应用名称
          short_name: title, // 应用的短名称
          description: description, // 应用的描述
          theme_color: "#ffffff", // 主题颜色
          lang: "zh-CN",
          icons: [
            {
              src: "./images/pwa-192x192.png", // 图标路径
              sizes: "192x192", // 图标尺寸
              type: "image/png", // 图标类型
              purpose: "any",
            },
            {
              src: "./images/pwa-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any",
            },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{css,js,html,svg,png,ico,txt,woff2,moc,json}"], // 匹配需要缓存的文件类型
          globIgnores: ["sw.js"],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/model\.hacxy\.cn\/.*/i, // 匹配需要缓存的 Google 字体
              handler: "CacheFirst", // 缓存优先策略
              options: {
                cacheName: "live2d-model-hacxy", // 缓存名称
                expiration: {
                  maxEntries: 30, // 最大缓存条目数
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 缓存有效期，365天
                },
                cacheableResponse: {
                  statuses: [0, 200], // 缓存的响应状态码
                },
              },
            },
            {
              urlPattern: /^https:\/\/giscus\.app\/.*/i, // 匹配需要缓存的 Google 字体
              handler: "CacheFirst", // 缓存优先策略
              options: {
                cacheName: "giscus", // 缓存名称
                expiration: {
                  maxEntries: 20, // 最大缓存条目数
                  maxAgeSeconds: 60 * 60 * 24 * 7, // 缓存有效期，7天
                },
                cacheableResponse: {
                  statuses: [0, 200], // 缓存的响应状态码
                },
              },
            },
            {
              urlPattern: /^https:\/\/gh-proxy\.com\/.*/i, // 匹配需要缓存的 gh-proxy 图片
              handler: "CacheFirst", // 网络优先策略
              options: {
                cacheName: "gh-proxy", // 缓存名称
                expiration: {
                  maxEntries: 50, // 最大缓存条目数
                  maxAgeSeconds: 60 * 60 * 24 * 7, // 缓存有效期，365天
                },
                cacheableResponse: {
                  statuses: [0, 200], // 缓存的响应状态码
                },
              },
            },
            {
              urlPattern: /^https:\/\/proxy\.pipers\.cn\/.*/i, // 匹配需要缓存的 gh-proxy 图片
              handler: "CacheFirst", // 网络优先策略
              options: {
                cacheName: "proxy-pipers", // 缓存名称
                expiration: {
                  maxEntries: 50, // 最大缓存条目数
                  maxAgeSeconds: 60 * 60 * 24 * 7, // 缓存有效期，365天
                },
                cacheableResponse: {
                  statuses: [0, 200], // 缓存的响应状态码
                },
              },
            },
            {
              urlPattern: /\.(js|html)(\?.*)?/i, // 匹配json后缀
              handler: "NetworkFirst", // 缓存优先策略
              options: {
                cacheName: "docs", // 缓存名称
                expiration: {
                  maxEntries: 200, // 最大缓存条目数
                  maxAgeSeconds: 60 * 60 * 24 * 3, // 缓存有效期，3天
                },
                cacheableResponse: {
                  statuses: [0, 200], // 缓存的响应状态码
                },
              },
            },
          ],
        },
      },
    },
    [
      {
        documentRootPath: "/src",
        scanStartPath: 'go',
        resolvePath: '/go/',
        collapsed: false,
        useTitleFromFileHeading: true,
        useTitleFromFrontmatter: true,
        sortMenusOrderNumericallyFromLink: true,
        includeRootIndexFile: false,
        manualSortFileNameByPriority: ['关于', '指南', '音乐模块', '网易云音乐', 'QQ音乐', '酷狗音乐']
      }
    ]);
  const sortByOrder = (items: any[], order: string[]) => {
    if (!Array.isArray(items)) return items;
    const norm = (s: any) => String(s || '').replace(/\s+/g, '');
    return [...items].sort((a, b) => {
      const ia = order.indexOf(norm(a?.text));
      const ib = order.indexOf(norm(b?.text));
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  };
  const sb = (cfg as any)?.themeConfig?.sidebar;
  const sortSidebarArr = (arr: any[]) => {
    const sorted = sortByOrder(arr, ['关于', '指南', '音乐模块']);
    for (const grp of sorted) {
      if (normText(grp?.text) === '音乐模块' && Array.isArray(grp.items)) {
        grp.items = sortByOrder(grp.items, ['网易云音乐', 'QQ音乐', '酷狗音乐']);
      }
    }
    return sorted;
  };
  const normText = (s: any) => String(s || '').replace(/\s+/g, '');
  if (Array.isArray(sb)) {
    (cfg as any).themeConfig.sidebar = sortSidebarArr(sb);
  } else if (sb && typeof sb === 'object') {
    for (const k of Object.keys(sb)) {
      if (Array.isArray(sb[k])) {
        sb[k] = sortSidebarArr(sb[k]);
      }
    }
  }
  return cfg;
})
