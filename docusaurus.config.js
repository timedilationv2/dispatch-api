module.exports = {
 title:'Dispatch API', url:'https://timedilationv2.github.io', baseUrl:'/dispatch-api/',
 onBrokenLinks:'throw',
 presets:[['classic',{blog:false,docs:{routeBasePath:'/',sidebarPath:require.resolve('./sidebar.js')},theme:{customCss:require.resolve('./style.css')}}]],
 themeConfig:{navbar:{title:'◈  Dispatch API  /  Arsalan Khan',items:[{to:'/setup',label:'Guides',position:'right'},{to:'/reference',label:'API reference',position:'right'},{href:'https://github.com/timedilationv2/dispatch-api',label:'Source',position:'right'}]}}
}