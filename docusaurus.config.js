const config = {
  title: 'Dynexcel Documentation',
  tagline: 'Practical guides for Dynexcel Odoo solutions',
  favicon: 'img/dynexcel-logo-black.png',
  url: 'https://docs.dynexcel.com',
  baseUrl: '/',
  organizationName: 'farhanrashad',
  projectName: 'docs',
  deploymentBranch: 'gh-pages',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  staticDirectories: ['static', 'assets'],
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs/odoo/19',
          routeBasePath: 'odoo/19',
          sidebarPath: require.resolve('./sidebars/odoo19.js'),
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],
  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'odoo18',
        path: 'docs/odoo/18',
        routeBasePath: 'odoo/18',
        sidebarPath: require.resolve('./sidebars/odoo18.js'),
        showLastUpdateTime: true,
        showLastUpdateAuthor: false,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'odoo20',
        path: 'docs/odoo/20',
        routeBasePath: 'odoo/20',
        sidebarPath: require.resolve('./sidebars/odoo20.js'),
        showLastUpdateTime: true,
        showLastUpdateAuthor: false,
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/odoo/20/account_enterprise/', to: '/odoo/20/accounting/account_enterprise/'},
          {from: '/odoo/20/digital_invoicing/', to: '/odoo/20/accounting/digital_invoicing/'},
          {from: '/odoo/20/apollo_connector/', to: '/odoo/20/sales/apollo_connector/'},
          {from: '/odoo/20/gatepass/', to: '/odoo/20/inventory/gatepass/'},
          {from: '/odoo/20/internal_material_requisition/', to: '/odoo/20/inventory/internal_material_requisition/'},
          {from: '/odoo/20/mrp_shopfloor/', to: '/odoo/20/supply-chain/mrp_shopfloor/'},
          {from: '/odoo/20/dynamic_approvals/', to: '/odoo/20/extra-tools/dynamic_approvals/'},
          {from: '/odoo/20/project_agile/', to: '/odoo/20/services/project_agile/'},
        ],
      },
    ],
    [
      '@easyops-cn/docusaurus-search-local',
      {
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],
  themeConfig: {
    image: 'img/dynexcel-logo-black.png',
    navbar: {
      logo: {
        alt: 'Dynexcel',
        src: 'img/dynexcel-logo-black.png',
      },
      items: [
        {type: 'custom-version-switcher', position: 'right'},
        {
          href: 'https://dynexcel.com',
          label: 'Dynexcel.com',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Odoo 20', to: '/odoo/20/'},
            {label: 'Odoo 19', to: '/odoo/19/'},
            {label: 'Odoo 18', to: '/odoo/18/'},
          ],
        },
        {
          title: 'Dynexcel',
          items: [{label: 'Website', href: 'https://dynexcel.com'}],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Dynexcel.`,
    },
    prism: {
      additionalLanguages: ['bash', 'json', 'python'],
    },
  },
};

module.exports = config;
