// private, home or catalog
export const visibility='catalog'
export const preview=visibility==='private'
export const indexable=path=>path==='/'?!preview:visibility==='catalog'
export const robotsFor=path=>({index:indexable(path),follow:!preview})
