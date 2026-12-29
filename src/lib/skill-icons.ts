import pygameImage from '../assets/pygame-logo.png';
import workdayIcon from '../assets/workday.png';
import servicenowIcon from '../assets/servicenow.png';
import antigravityIcon from '../assets/antigravity.svg';
import langchainIcon from '../assets/langchain.svg';
import langgraphIcon from '../assets/langgraph.svg';
import { getIconData, iconToSVG, iconToHTML } from '@iconify/utils';
import { icons as simpleIcons } from '@iconify-json/simple-icons';
import { icons as phIcons } from '@iconify-json/ph';

const iconMap: Record<string, { id: string; color: string }> = {
  C: { id: 'simple-icons:c', color: '#A8B9CC' },
  'C++': { id: 'simple-icons:cplusplus', color: '#00599C' },
  Rust: { id: 'simple-icons:rust', color: '#DEA584' },
  Python: { id: 'simple-icons:python', color: '#3776AB' },
  Go: { id: 'simple-icons:go', color: '#00ADD8' },
  'C#': { id: 'simple-icons:csharp', color: '#512BD4' },
  Java: { id: 'simple-icons:openjdk', color: '#007396' },
  'HTML/CSS': { id: 'simple-icons:html5', color: '#E34F26' },
  'Tailwind CSS': { id: 'simple-icons:tailwindcss', color: '#06B6D4' },
  JavaScript: { id: 'simple-icons:javascript', color: '#F7DF1E' },
  TypeScript: { id: 'simple-icons:typescript', color: '#007ACC' },
  Swift: { id: 'simple-icons:swift', color: '#F05138' },
  PyTorch: { id: 'simple-icons:pytorch', color: '#EE4C2C' },
  TensorFlow: { id: 'simple-icons:tensorflow', color: '#FF6F00' },
  Keras: { id: 'simple-icons:keras', color: '#D00000' },
  'Scikit-learn': { id: 'simple-icons:scikitlearn', color: '#F7931E' },
  NumPy: { id: 'simple-icons:numpy', color: '#4DABCF' },
  Pandas: { id: 'simple-icons:pandas', color: '#E0E0E0' },
  OpenCV: { id: 'simple-icons:opencv', color: '#5C3EE8' },
  MCP: { id: 'simple-icons:modelcontextprotocol', color: '#FFFFFF' },
  React: { id: 'simple-icons:react', color: '#61DAFB' },
  Next: { id: 'simple-icons:nextdotjs', color: '#FFFFFF' },
  Node: { id: 'simple-icons:nodedotjs', color: '#339933' },
  Angular: { id: 'simple-icons:angular', color: '#DD0031' },
  Astro: { id: 'simple-icons:astro', color: '#FF5D01' },
  Vite: { id: 'simple-icons:vite', color: '#9135FF' },
  'Chart.js': { id: 'simple-icons:chartdotjs', color: '#FF6384' },
  Unity: { id: 'simple-icons:unity', color: '#FFFFFF' },
  Unreal: { id: 'simple-icons:unrealengine', color: '#FFFFFF' },
  Express: { id: 'simple-icons:express', color: '#FFFFFF' },
  Django: { id: 'simple-icons:django', color: '#44B78B' },
  FastAPI: { id: 'simple-icons:fastapi', color: '#009688' },
  Flask: { id: 'simple-icons:flask', color: '#FFFFFF' },
  PostgreSQL: { id: 'simple-icons:postgresql', color: '#4169E1' },
  MongoDB: { id: 'simple-icons:mongodb', color: '#47A248' },
  SQLite: { id: 'simple-icons:sqlite', color: '#003B57' },
  DuckDB: { id: 'simple-icons:duckdb', color: '#FFF000' },
  MySQL: { id: 'simple-icons:mysql', color: '#4479A1' },
  Cassandra: { id: 'simple-icons:apachecassandra', color: '#1287B1' },
  Redis: { id: 'simple-icons:redis', color: '#DC382D' },
  Spark: { id: 'simple-icons:apachespark', color: '#E25A1C' },
  Airflow: { id: 'simple-icons:apacheairflow', color: '#7DD3FC' },
  Databricks: { id: 'simple-icons:databricks', color: '#FF3621' },
  'Amazon Redshift': { id: 'simple-icons:amazonredshift', color: '#8C4FFF' },
  'Delta Lake': { id: 'ph:triangle', color: '#00ADD4' },
  'AWS Glue': { id: 'ph:intersect', color: '#8C4FFF' },
  'Amazon Athena': { id: 'ph:magnifying-glass', color: '#8C4FFF' },
  Snowflake: { id: 'simple-icons:snowflake', color: '#29B5E8' },
  Salesforce: { id: 'simple-icons:salesforce', color: '#00A1E0' },
  SAP: { id: 'simple-icons:sap', color: '#0FAAFF' },
  Oracle: { id: 'simple-icons:oracle', color: '#F80000' },
  Okta: { id: 'simple-icons:okta', color: '#007DC1' },
  MuleSoft: { id: 'simple-icons:mulesoft', color: '#00A0DF' },
  Splunk: { id: 'simple-icons:splunk', color: '#FFFFFF' },
  Datadog: { id: 'simple-icons:datadog', color: '#632CA6' },
  Pinecone: { id: 'ph:tree-evergreen-fill', color: '#30B8A2' },
  Qdrant: { id: 'simple-icons:qdrant', color: '#DC244C' },
  'GNU/Linux': { id: 'simple-icons:linux', color: '#FCC624' },
  Git: { id: 'simple-icons:git', color: '#F05032' },
  GitHub: { id: 'simple-icons:github', color: '#FFFFFF' },
  Docker: { id: 'simple-icons:docker', color: '#2496ED' },
  Kubernetes: { id: 'simple-icons:kubernetes', color: '#326CE5' },
  Kafka: { id: 'simple-icons:apachekafka', color: '#FFFFFF' },
  Selenium: { id: 'simple-icons:selenium', color: '#43B02A' },
  'Power BI': { id: 'simple-icons:powerbi', color: '#F2C811' },
  Tableau: { id: 'simple-icons:tableau', color: '#E97627' },
  Stripe: { id: 'simple-icons:stripe', color: '#008CDD' },
  dbt: { id: 'simple-icons:dbt', color: '#FF694A' },
  'Claude Code': { id: 'simple-icons:claude', color: '#D4A574' },
  Cursor: { id: 'simple-icons:cursor', color: '#FFFFFF' },
  Codex: { id: 'simple-icons:openai', color: '#FFFFFF' },
  OpenCode: { id: 'simple-icons:opencode', color: '#FFFFFF' },
  'GitHub Copilot': { id: 'simple-icons:githubcopilot', color: '#FFFFFF' },
  Lovable: { id: 'ph:heart-fill', color: '#EC4899' },
  Bolt: { id: 'simple-icons:stackblitz', color: '#1389FD' },
  Replit: { id: 'simple-icons:replit', color: '#F26207' },
  Windsurf: { id: 'simple-icons:windsurf', color: '#22D3EE' },
  'Google Cloud Platform': { id: 'simple-icons:googlecloud', color: '#FBBC05' },
  'Amazon Web Services': { id: 'simple-icons:amazonaws', color: '#FF9900' },
  'Microsoft Azure': { id: 'simple-icons:microsoftazure', color: '#0078D4' },
  Agile: { id: 'ph:timer', color: '#A1A1AA' },
  Scrum: { id: 'ph:users-three', color: '#A1A1AA' },
  Kanban: { id: 'ph:kanban', color: '#A1A1AA' },
  'Test Driven Development': { id: 'ph:flask', color: '#A1A1AA' },
  'CI/CD': { id: 'ph:infinity', color: '#A1A1AA' },
  MonoGame: { id: 'simple-icons:monogame', color: '#E73C00' },
  Ruby: { id: 'simple-icons:ruby', color: '#CC342D' },
  'Spring Boot': { id: 'simple-icons:springboot', color: '#6DB33F' },
  '.NET': { id: 'simple-icons:dotnet', color: '#512BD4' },
  'Ruby on Rails': { id: 'simple-icons:rubyonrails', color: '#D30001' },
  MLflow: { id: 'simple-icons:mlflow', color: '#0194E2' },
  Nix: { id: 'simple-icons:nixos', color: '#5277C3' },
  Terraform: { id: 'simple-icons:terraform', color: '#844FBA' },
  gRPC: { id: 'ph:plugs-connected', color: '#2DA6B0' },
  Godot: { id: 'simple-icons:godotengine', color: '#478CBF' },
  Kotlin: { id: 'simple-icons:kotlin', color: '#7F52FF' },
  SQL: { id: 'ph:database', color: '#A1A1AA' },
  Zig: { id: 'simple-icons:zig', color: '#F7A41D' },
  Bash: { id: 'simple-icons:gnubash', color: '#4EAA25' },
  Cloudflare: { id: 'simple-icons:cloudflare', color: '#F38020' },
  Vercel: { id: 'simple-icons:vercel', color: '#FFFFFF' },
  Jenkins: { id: 'simple-icons:jenkins', color: '#D24939' },
  REST: { id: 'ph:arrows-left-right', color: '#A1A1AA' },
  GraphQL: { id: 'simple-icons:graphql', color: '#E10098' },
};

const iconSets: Record<string, typeof simpleIcons> = {
  'simple-icons': simpleIcons,
  ph: phIcons,
};

function getSvg(id: string, style: string): string | undefined {
  const [prefix, name] = id.split(':');
  const set = iconSets[prefix];
  if (!set) return undefined;
  const data = getIconData(set, name);
  if (!data) return undefined;
  const rendered = iconToSVG(data);
  return iconToHTML(rendered.body, {
    ...rendered.attributes,
    style,
    'aria-hidden': 'true',
  });
}

export function skillIcons(styleFor: (color: string) => string) {
  const svgCache: Record<string, string> = {};
  for (const [name, { id, color }] of Object.entries(iconMap)) {
    const svg = getSvg(id, styleFor(color));
    if (svg) svgCache[name] = svg;
  }
  svgCache['Pygame'] = `<img src="${pygameImage.src}" alt="Pygame logo" />`;
  svgCache['Workday'] = `<img src="${workdayIcon.src}" alt="Workday logo" />`;
  svgCache['ServiceNow'] = `<img src="${servicenowIcon.src}" alt="ServiceNow logo" />`;
  svgCache['Antigravity'] = `<img src="${antigravityIcon.src}" alt="Antigravity logo" />`;
  svgCache['LangChain'] = `<img src="${langchainIcon.src}" alt="LangChain logo" />`;
  svgCache['LangGraph'] = `<img src="${langgraphIcon.src}" alt="LangGraph logo" />`;
  return svgCache;
}
