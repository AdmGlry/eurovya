export const base=new URL(process.env.NEXT_PUBLIC_STORE_ORIGIN||'https://eurovya-ma.tidyeft16.chatgpt.site')
export const url=path=>new URL(path,base).href
