export const sections = [
  {
    title: 'Get started',
    topics: [
      ['system-setup', 'System setup'],
      ['data-migration', 'Data migration']
    ]
  },
  {
    title: 'Master data',
    topics: [
      ['items', 'Items'],
      ['customers', 'Customers and pricing'],
      ['suppliers', 'Suppliers'],
      ['salespeople', 'Salespeople']
    ]
  },
  {
    title: 'Sales and service',
    topics: [
      ['b2b-sales', 'B2B sales'],
      ['retail-sales', 'Retail sales'],
      ['service-management', 'Service management'],
      ['opportunities', 'B2B opportunities'],
      ['public-tenders', 'Public tenders'],
      ['tender-guarantees-samples', 'Tender guarantees and samples']
    ]
  },
  {
    title: 'Supply chain',
    topics: [
      ['purchasing', 'Purchasing'],
      ['assembly', 'Assembly and production'],
      ['inventory', 'Inventory'],
      ['warehouse-management', 'Warehouse management'],
      ['warehouse-customizations', 'Warehouse customizations']
    ]
  },
  {
    title: 'Finance and reporting',
    topics: [
      ['accounting', 'Accounting'],
      ['financial-operations', 'Financial operations'],
      ['financial-management', 'Financial management'],
      ['customer-group-reports', 'Customer group reports'],
      ['bc-reports', 'Business Central reports']
    ]
  },
  {
    title: 'Integrations',
    topics: [
      ['eshop-integration', 'E-shop'],
      ['bc-integration', 'Business Central integration'],
      ['sunlight-edi', 'Sunlight EDI'],
      ['shipserv-edi', 'ShipServ EDI']
    ]
  }
];

export const topics = sections.flatMap(section => section.topics);
