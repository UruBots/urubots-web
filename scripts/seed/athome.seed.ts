// RoboCup@Home OPL 2027 page content (robot ROBBIE), as provided by the team. Loaded into the `athome` document of Prismic.
export const LOCALES = ['en-us', 'es-ar', 'pt-br'] as const;
export type AtHomeLocale = (typeof LOCALES)[number];
export type ByLocale = Record<AtHomeLocale, string>;

const L = (en: string, es: string, pt: string): ByLocale => ({ 'en-us': en, 'es-ar': es, 'pt-br': pt });
const same = (s: string): ByLocale => L(s, s, s);

export const SITE = 'https://urubots.uy';
export const REPO_URL = 'https://github.com/UruBots/robbie-at-home';
export const SIM_REPO_URL = 'https://github.com/UruBots/robbie-athome-sim';
export const ORG_URL = 'https://github.com/UruBots';
export const LEAGUE_URL = 'https://athome.robocup.org/';
export const CONTACT_EMAIL = 'pablo.moraes@utec.edu.uy';
export const INSTITUTIONAL_EMAIL = 'urubots.itrn@utec.edu.uy';

const scholar = (user: string, hl: string) => `https://scholar.google.com/citations?user=${user}&hl=${hl}`;

export const seo = {
  title: L('RoboCup@Home OPL 2027 — UruBots', 'RoboCup@Home OPL 2027 — UruBots', 'RoboCup@Home OPL 2027 — UruBots'),
  description: L(
    'UruBots (UTEC, Uruguay) application to the RoboCup@Home Open Platform League 2027 with the ROBBIE domestic service robot.',
    'Postulación de UruBots (UTEC, Uruguay) a la RoboCup@Home Open Platform League 2027 con el robot de servicio doméstico ROBBIE.',
    'Candidatura da UruBots (UTEC, Uruguai) à RoboCup@Home Open Platform League 2027 com o robô de serviço doméstico ROBBIE.',
  ),
};

export const hero = {
  eyebrow: same('RoboCup@Home · Open Platform League 2027'),
  title: same('ROBBIE (Robbie@Home)'),
  description: L(
    'A low-cost domestic service robot developed by team UruBots at Universidad Tecnológica del Uruguay (UTEC) — ITR Norte, Rivera, Uruguay.',
    'Robot de servicio doméstico de bajo costo desarrollado por el equipo UruBots en la Universidad Tecnológica del Uruguay (UTEC) — ITR Norte, Rivera, Uruguay.',
    'Robô de serviço doméstico de baixo custo desenvolvido pela equipe UruBots na Universidad Tecnológica del Uruguay (UTEC) — ITR Norte, Rivera, Uruguai.',
  ),
  event: L(
    'Target event: RoboCup 2027 · Nuremberg, Germany · June 15–21, 2027',
    'Evento objetivo: RoboCup 2027 · Núremberg, Alemania · 15 al 21 de junio de 2027',
    'Evento-alvo: RoboCup 2027 · Nuremberg, Alemanha · 15 a 21 de junho de 2027',
  ),
};

/** `href` null = link still to be set by the team in Prismic (the button stays hidden until then). */
export interface ButtonSeed { label: ByLocale; href: ((lang: AtHomeLocale) => string) | null; primary: boolean; newTab: boolean }

export const materials = {
  title: L('Qualification Materials', 'Materiales de cualificación', 'Materiais de qualificação'),
  videosTitle: L('Videos', 'Videos', 'Vídeos'),
  buttons: [
    { label: L('Team Description Paper (PDF)', 'Team Description Paper (PDF)', 'Team Description Paper (PDF)'), href: null, primary: true, newTab: true },
    { label: L('Qualification video', 'Video de cualificación', 'Vídeo de qualificação'), href: null, primary: true, newTab: true },
    { label: L('Open-source repository', 'Repositorio de código abierto', 'Repositório de código aberto'), href: () => REPO_URL, primary: true, newTab: true },
    { label: L('Publications (2022–2026)', 'Publicaciones (2022–2026)', 'Publicações (2022–2026)'), href: (l) => `${SITE}/${l}/research`, primary: true, newTab: false },
    { label: L('Competition History', 'Historial de competencias', 'Histórico de competições'), href: (l) => `${SITE}/${l}/award`, primary: false, newTab: false },
    { label: L('UruBots on GitHub', 'UruBots en GitHub', 'UruBots no GitHub'), href: () => ORG_URL, primary: false, newTab: true },
    { label: L('RoboCup@Home league', 'Liga RoboCup@Home', 'Liga RoboCup@Home'), href: () => LEAGUE_URL, primary: false, newTab: true },
  ] as ButtonSeed[],
};

export const gallery = { title: L('The robot', 'El robot', 'O robô') };

export const platform = {
  title: L('ROBBIE platform', 'Plataforma ROBBIE', 'Plataforma ROBBIE'),
  intro: L(
    'ROBBIE (Robbie@Home) is a custom low-cost domestic service robot developed by UruBots for the RoboCup@Home Open Platform League (OPL), at Universidad Tecnológica del Uruguay (UTEC), ITR Norte, Rivera.',
    'ROBBIE (Robbie@Home) es un robot de servicio doméstico propio y de bajo costo, desarrollado por UruBots para la RoboCup@Home Open Platform League (OPL) en la Universidad Tecnológica del Uruguay (UTEC), ITR Norte, Rivera.',
    'ROBBIE (Robbie@Home) é um robô de serviço doméstico próprio e de baixo custo, desenvolvido pela UruBots para a RoboCup@Home Open Platform League (OPL) na Universidad Tecnológica del Uruguay (UTEC), ITR Norte, Rivera.',
  ),
  sections: [
    {
      title: L('Mobile Base & Navigation', 'Base móvil y navegación', 'Base móvel e navegação'),
      body: L(
        'Differential-drive base built with dual 6.5" BLDC hoverboard hub motors (custom STM32F103 FOC firmware, 90 Hall ticks/rev, track_width = 0.5620 m, wheel_radius = 0.0853 m) and a Hokuyo UST-05LX 2D LiDAR (270°, 0.06–5 m, 40 Hz, beam height 38 cm), running Nav2 + AMCL + SmacPlanner2D + RegulatedPurePursuit on ROS 2 Jazzy.',
        'Base de tracción diferencial con dos motores de cubo BLDC de hoverboard de 6,5" (firmware FOC propio en STM32F103, 90 ticks Hall/vuelta, track_width = 0,5620 m, wheel_radius = 0,0853 m) y un LiDAR 2D Hokuyo UST-05LX (270°, 0,06–5 m, 40 Hz, haz a 38 cm de altura), con Nav2 + AMCL + SmacPlanner2D + RegulatedPurePursuit sobre ROS 2 Jazzy.',
        'Base de tração diferencial com dois motores de cubo BLDC de hoverboard de 6,5" (firmware FOC próprio em STM32F103, 90 ticks Hall/volta, track_width = 0,5620 m, wheel_radius = 0,0853 m) e um LiDAR 2D Hokuyo UST-05LX (270°, 0,06–5 m, 40 Hz, feixe a 38 cm de altura), com Nav2 + AMCL + SmacPlanner2D + RegulatedPurePursuit sobre ROS 2 Jazzy.',
      ),
    },
    {
      title: L('Torso & Manipulation', 'Torso y manipulación', 'Torso e manipulação'),
      body: L(
        'NEMA23 / ESP32-S3 vertical prismatic lift column and a side-mounted 6-DOF AgileX Piper manipulator with parallel gripper and an eye-in-hand Orbbec DaBai DC1 camera, planned with MoveIt 2 (TRAC-IK + OMPL) and supervised via a FollowJointTrajectory action server.',
        'Columna elevadora prismática vertical NEMA23 / ESP32-S3 y un manipulador AgileX Piper de 6 GDL montado lateralmente, con pinza paralela y cámara Orbbec DaBai DC1 en la muñeca (eye-in-hand), planificado con MoveIt 2 (TRAC-IK + OMPL) y supervisado mediante un action server FollowJointTrajectory.',
        'Coluna elevatória prismática vertical NEMA23 / ESP32-S3 e um manipulador AgileX Piper de 6 GDL montado lateralmente, com garra paralela e câmera Orbbec DaBai DC1 no punho (eye-in-hand), planejado com MoveIt 2 (TRAC-IK + OMPL) e supervisionado por um action server FollowJointTrajectory.',
      ),
    },
    {
      title: L('Head & HRI', 'Cabeza e interacción humano-robot', 'Cabeça e interação humano-robô'),
      body: L(
        '2-DOF Dynamixel XL430-W250 pan-tilt head carrying an Intel RealSense D435 RGB-D camera, a RODE VideoMic GO II directional shotgun microphone, an animated facial display and a TTS speaker.',
        'Cabeza pan-tilt de 2 GDL con Dynamixel XL430-W250 que lleva una cámara RGB-D Intel RealSense D435, un micrófono direccional RODE VideoMic GO II, una pantalla facial animada y un parlante TTS.',
        'Cabeça pan-tilt de 2 GDL com Dynamixel XL430-W250 que leva uma câmera RGB-D Intel RealSense D435, um microfone direcional RODE VideoMic GO II, um display facial animado e um alto-falante TTS.',
      ),
    },
    {
      title: L('Distributed Compute', 'Cómputo distribuido', 'Computação distribuída'),
      body: L(
        'Wired 1 Gb/s Ethernet, ROS 2 Jazzy + CycloneDDS unicast, no team Wi-Fi hotspots. Host 1 (Intel NUC i3-1220P, Ubuntu 24.04): Nav2, AMCL, RealSense D435 face/pose perception (YuNet/SFace, YOLOv8-pose), Receptionist & Mission Executor, deterministic bilingual NL/GPSR compiler, local models (Qwen2.5 1.5B grammar-bounded LLM fallback and SmolVLM 500M VLM) and the Robbie@Home Studio semantic web editor — 100% onboard, zero cloud, zero Wi-Fi hotspot. Host 2 (NVIDIA Jetson Orin Nano Super 8 GB, JetPack 7.2.1 / L4T R39.2.1, Ubuntu 24.04): 50 Hz CAN Piper controller, U2D2 pan-tilt node, Orbbec DaBai wrist stream + TensorRT FP16 YOLO detector (55 FPS end-to-end on GPU vs. 5.2 FPS on CPU, verified on hardware), and on-demand faster-whisper ASR with Silero VAD.',
        'Ethernet cableada de 1 Gb/s, ROS 2 Jazzy + CycloneDDS unicast, sin hotspots Wi-Fi del equipo. Host 1 (Intel NUC i3-1220P, Ubuntu 24.04): Nav2, AMCL, percepción de rostros/pose con RealSense D435 (YuNet/SFace, YOLOv8-pose), Receptionist y Mission Executor, compilador NL/GPSR bilingüe determinista, modelos locales (LLM de respaldo Qwen2.5 1.5B acotado por gramática y VLM SmolVLM 500M) y el editor web semántico Robbie@Home Studio — 100% a bordo, cero nube, cero hotspot Wi-Fi. Host 2 (NVIDIA Jetson Orin Nano Super 8 GB, JetPack 7.2.1 / L4T R39.2.1, Ubuntu 24.04): controlador CAN del Piper a 50 Hz, nodo pan-tilt U2D2, stream de la cámara de muñeca Orbbec DaBai + detector YOLO TensorRT FP16 (55 FPS de punta a punta en GPU frente a 5,2 FPS en CPU, verificado en hardware) y ASR faster-whisper bajo demanda con Silero VAD.',
        'Ethernet cabeada de 1 Gb/s, ROS 2 Jazzy + CycloneDDS unicast, sem hotspots Wi-Fi da equipe. Host 1 (Intel NUC i3-1220P, Ubuntu 24.04): Nav2, AMCL, percepção de rostos/pose com RealSense D435 (YuNet/SFace, YOLOv8-pose), Receptionist e Mission Executor, compilador NL/GPSR bilíngue determinístico, modelos locais (LLM de reserva Qwen2.5 1.5B restrito por gramática e VLM SmolVLM 500M) e o editor web semântico Robbie@Home Studio — 100% embarcado, zero nuvem, zero hotspot Wi-Fi. Host 2 (NVIDIA Jetson Orin Nano Super 8 GB, JetPack 7.2.1 / L4T R39.2.1, Ubuntu 24.04): controlador CAN do Piper a 50 Hz, nó pan-tilt U2D2, stream da câmera de punho Orbbec DaBai + detector YOLO TensorRT FP16 (55 FPS de ponta a ponta na GPU contra 5,2 FPS na CPU, verificado em hardware) e ASR faster-whisper sob demanda com Silero VAD.',
      ),
    },
  ],
  noteTitle: L('Safety & Evidence Note', 'Nota de seguridad y evidencia', 'Nota de segurança e evidências'),
  noteBody: L(
    'Restaurant (2026.2 Rulebook) and Receptionist (HRI Challenge) have physical autonomous runs on ROBBIE, with calibrated Piper arm poses for delivery and a front basket. HRI bag handoff, physical hand-eye calibration and floor-bag grasping remain validated in simulation (SIM_PASS) and are backed by more than 1,700 automated tests; simulation results validate software logic and kinematics only and do not demonstrate physical safety on real hardware. All actuator drivers boot disabled by default (auto_enable=False on Piper, auto_torque=false on pan-tilt), reject motion commands without fresh hardware feedback, and never publish synthetic zeros as measured joint states.',
    'Restaurant (Rulebook 2026.2) y Receptionist (HRI Challenge) cuentan con pruebas autónomas físicas en ROBBIE, con poses calibradas del brazo Piper para la entrega y una canasta frontal. La entrega de bolsa en HRI, la calibración hand-eye física y el agarre de bolsas del piso siguen validados en simulación (SIM_PASS) y respaldados por más de 1.700 tests automatizados; los resultados en simulación validan solo la lógica de software y la cinemática, y no demuestran seguridad física en el hardware real. Todos los drivers de actuadores arrancan deshabilitados por defecto (auto_enable=False en el Piper, auto_torque=false en el pan-tilt), rechazan comandos de movimiento sin realimentación reciente del hardware y nunca publican ceros sintéticos como estados articulares medidos.',
    'Restaurant (Rulebook 2026.2) e Receptionist (HRI Challenge) contam com testes autônomos físicos no ROBBIE, com poses calibradas do braço Piper para a entrega e uma cesta frontal. A entrega de sacola no HRI, a calibração hand-eye física e a pegada de sacolas do chão seguem validadas em simulação (SIM_PASS) e respaldadas por mais de 1.700 testes automatizados; os resultados em simulação validam apenas a lógica de software e a cinemática e não demonstram segurança física no hardware real. Todos os drivers de atuadores iniciam desabilitados por padrão (auto_enable=False no Piper, auto_torque=false no pan-tilt), rejeitam comandos de movimento sem realimentação recente do hardware e nunca publicam zeros sintéticos como estados articulares medidos.',
  ),
};

export const achievements = {
  title: L('Competition History & Scientific Achievements', 'Historial de competencias y logros científicos', 'Histórico de competições e conquistas científicas'),
  robocupTitle: L('Previous RoboCup participations', 'Participaciones previas en RoboCup', 'Participações anteriores na RoboCup'),
  robocup: [
    { year: '2025', text: L(
      'RoboCup 2025, Salvador, Brazil — 1st place Mobility subcategory & 5th overall in the Rescue Robot League; RoboCup@Work participant.',
      'RoboCup 2025, Salvador, Brasil — 1.er puesto en la subcategoría Mobility y 5.º en la general de la Rescue Robot League; participante en RoboCup@Work.',
      'RoboCup 2025, Salvador, Brasil — 1º lugar na subcategoria Mobility e 5º no geral da Rescue Robot League; participante da RoboCup@Work.') },
    { year: '2026', text: L(
      'RoboCup 2026, South Korea — qualified and represented Uruguay.',
      'RoboCup 2026, Corea del Sur — clasificó y representó a Uruguay.',
      'RoboCup 2026, Coreia do Sul — classificou-se e representou o Uruguai.') },
    { year: '2027', text: L(
      'RoboCup@Home OPL 2027, Nuremberg — UruBots’ debut in RoboCup@Home.',
      'RoboCup@Home OPL 2027, Núremberg — debut de UruBots en RoboCup@Home.',
      'RoboCup@Home OPL 2027, Nuremberg — estreia da UruBots na RoboCup@Home.') },
  ],
  tournamentsTitle: L('International & regional tournaments', 'Torneos internacionales y regionales', 'Torneios internacionais e regionais'),
  tournaments: [
    { year: '2026', text: L(
      'FIRA RoboWorld Cup 2026, Canada — 1st place United Technical Challenge & 4th overall, Autonomous Cars.',
      'FIRA RoboWorld Cup 2026, Canadá — 1.er puesto United Technical Challenge y 4.º en la general, Autonomous Cars.',
      'FIRA RoboWorld Cup 2026, Canadá — 1º lugar United Technical Challenge e 4º no geral, Autonomous Cars.') },
    { year: '2025', text: L(
      'FIRA 2025, Daegu — 1st place Autonomous Drones Technical Challenge.',
      'FIRA 2025, Daegu — 1.er puesto Autonomous Drones Technical Challenge.',
      'FIRA 2025, Daegu — 1º lugar Autonomous Drones Technical Challenge.') },
    { year: '2024', text: L(
      'FIRA 2024, Brazil — 3rd place Autonomous Cars & 3rd place Humanoids.',
      'FIRA 2024, Brasil — 3.er puesto Autonomous Cars y 3.er puesto Humanoids.',
      'FIRA 2024, Brasil — 3º lugar Autonomous Cars e 3º lugar Humanoids.') },
    { year: '2023', text: L(
      'FIRA 2023, Germany — 1st place Mission Impossible United. Plus national/regional robotics events and WorldSkills Chile.',
      'FIRA 2023, Alemania — 1.er puesto Mission Impossible United. Además, eventos nacionales y regionales de robótica y WorldSkills Chile.',
      'FIRA 2023, Alemanha — 1º lugar Mission Impossible United. Além de eventos nacionais e regionais de robótica e a WorldSkills Chile.') },
  ],
  historyLabel: L('Full competition history', 'Historial completo de competencias', 'Histórico completo de competições'),
  publicationsTitle: L('Relevant downloadable publications (last 5 years)', 'Publicaciones descargables relevantes (últimos 5 años)', 'Publicações para download relevantes (últimos 5 anos)'),
  publications: [
    { title: 'Hybrid Attention Estimation Pipeline for Adaptive HRI Using an Expressive Robotic Head', meta: 'Moraes, Rodriguez, Peters et al. · arXiv · 2026', href: 'https://arxiv.org/pdf/2608.00284', label: 'PDF' },
    { title: 'Remote vs. Presence Laboratories in Human-Robot Interaction with Social Robots: A Study on Task Performance', meta: 'Peters, Blum, Al Krad, Moraes et al. · ICSR 2025, Springer LNCS · 2025', href: 'https://doi.org/10.1007/978-981-95-2379-5_7', label: 'DOI' },
    { title: 'Reducing Latency in LLM-Based Natural Language Commands Processing for Robot Navigation', meta: 'Pollini, Guterres, Guerra et al. · IEEE INDIN · 2025', href: 'https://arxiv.org/pdf/2506.00075', label: 'PDF' },
    { title: 'UruBots RoboCup Work Team Description Paper', meta: 'Sodre, Deniz, Moraes et al. · arXiv · 2025', href: 'https://arxiv.org/pdf/2504.09755', label: 'PDF' },
    { title: 'RoboCup Rescue 2025 Team Description Paper UruBots', meta: 'Farias, Moraes, Nunes et al. · arXiv · 2025', href: 'https://arxiv.org/pdf/2504.09778', label: 'PDF' },
  ],
  allPublicationsLabel: L('View all downloadable publications (2022–2026)', 'Ver todas las publicaciones descargables (2022–2026)', 'Ver todas as publicações para download (2022–2026)'),
};

export const repos = {
  title: L('Open-source software', 'Software de código abierto', 'Software de código aberto'),
  items: [
    {
      name: 'UruBots/robbie-at-home', href: REPO_URL, featured: true,
      badge: L('Main repository · Apache-2.0', 'Repositorio principal · Apache-2.0', 'Repositório principal · Apache-2.0'),
      description: L(
        'ROBBIE (Robbie@Home) open-source ROS 2 Jazzy repository for RoboCup@Home 2027 OPL (Apache-2.0). Includes full ROS 2 Jazzy colcon workspace, URDF/Xacro, MoveIt 2, Gazebo Harmonic simulation, and step-by-step setup instructions in the README.',
        'Repositorio de código abierto ROS 2 Jazzy de ROBBIE (Robbie@Home) para RoboCup@Home 2027 OPL (Apache-2.0). Incluye el workspace colcon completo de ROS 2 Jazzy, URDF/Xacro, MoveIt 2, simulación en Gazebo Harmonic e instrucciones de instalación paso a paso en el README.',
        'Repositório de código aberto ROS 2 Jazzy do ROBBIE (Robbie@Home) para a RoboCup@Home 2027 OPL (Apache-2.0). Inclui o workspace colcon completo de ROS 2 Jazzy, URDF/Xacro, MoveIt 2, simulação no Gazebo Harmonic e instruções de instalação passo a passo no README.',
      ),
    },
    {
      name: 'UruBots/robbie-athome-sim', href: SIM_REPO_URL, featured: false,
      badge: L('Companion simulation repository', 'Repositorio complementario de simulación', 'Repositório complementar de simulação'),
      description: L(
        'Robbie@Home simulation: Gazebo Harmonic + ROS 2 Jazzy, Restaurant task.',
        'Simulación de Robbie@Home: Gazebo Harmonic + ROS 2 Jazzy, tarea Restaurant.',
        'Simulação do Robbie@Home: Gazebo Harmonic + ROS 2 Jazzy, tarefa Restaurant.',
      ),
    },
    {
      name: 'github.com/UruBots', href: ORG_URL, featured: false,
      badge: L('Team organization', 'Organización del equipo', 'Organização da equipe'),
      description: L('All UruBots open-source projects.', 'Todos los proyectos de código abierto de UruBots.', 'Todos os projetos de código aberto da UruBots.'),
    },
  ],
  packagesTitle: L('Packages contributed by the team', 'Paquetes aportados por el equipo', 'Pacotes contribuídos pela equipe'),
  packages: [
    'hoverboard_base', 'base_athome_bringup', 'base_athome_navigation', 'base_athome_mapping', 'base_athome_perception',
    'base_athome_moveit_config', 'base_athome_skills', 'base_athome_sim', 'jetson_head', 'tools/urdf_editor', 'tools/gpsr_parser',
  ],
};

export interface PersonSeed { name: string; role: ByLocale | null; url: string | null }
const P = (name: string, role: ByLocale | null = null, url: string | null = null): PersonSeed => ({ name, role, url });

const software = L('Software', 'Software', 'Software');
const outreach = L('Marketing & Outreach', 'Marketing y divulgación', 'Marketing e divulgação');

export const team = {
  title: L('Team', 'Equipo', 'Equipe'),
  roles: [
    { label: L('Principal Investigator', 'Investigador principal', 'Pesquisador principal'), name: 'Ricardo Bedin Grando', url: scholar('YxiYXRQAAAAJ', 'es'), email: null },
    { label: L('Team Leader', 'Líder del equipo', 'Líder da equipe'), name: 'Pablo Moraes', url: scholar('IU5ck6AAAAAJ', 'pt-BR'), email: CONTACT_EMAIL },
    { label: L('Contact Person', 'Persona de contacto', 'Pessoa de contato'), name: 'Pablo Moraes (UruBots @Home)', url: null, email: CONTACT_EMAIL },
  ],
  facultyTitle: L(
    'Research Faculty · Postgraduate Program in Robotics & AI',
    'Cuerpo docente de investigación · Posgrado en Robótica e IA',
    'Corpo docente de pesquisa · Pós-graduação em Robótica e IA',
  ),
  faculty: [
    P('Ricardo Bedin Grando', L('Principal Investigator', 'Investigador principal', 'Pesquisador principal'), scholar('YxiYXRQAAAAJ', 'es')),
    P('Bruna de Vargas Guterres', L('Professor, Postgraduate Program in Robotics & AI', 'Profesora, Posgrado en Robótica e IA', 'Professora, Pós-graduação em Robótica e IA'), scholar('eXRat0gAAAAJ', 'pt-BR')),
    P('André Kelbouscas', L('Professor & Co-Founder, Postgraduate Program in Robotics & AI', 'Profesor y cofundador, Posgrado en Robótica e IA', 'Professor e cofundador, Pós-graduação em Robótica e IA'), scholar('D6OlIpUAAAAJ', 'pt-BR')),
  ],
  coLeaderTitle: L('Co-Team Leader', 'Co-líder del equipo', 'Co-líder da equipe'),
  coLeaders: [P('Mónica Rodríguez', L('Mechanics & Control', 'Mecánica y control', 'Mecânica e controle'), scholar('MdG9LSsAAAAJ', 'es'))],
  membersTitle: L('RoboCup@Home 2027 members', 'Integrantes RoboCup@Home 2027', 'Integrantes RoboCup@Home 2027'),
  memberGroups: [
    { area: L('Software & Architecture', 'Software y arquitectura', 'Software e arquitetura'), members: [
      P('Sebastián Barcelona', L('Graduate Researcher / Software', 'Investigador de posgrado / Software', 'Pesquisador de pós-graduação / Software'), scholar('m1f4kn4AAAAJ', 'pt-BR')),
      P('Gabriela Flores', software),
      P('Santiago Fernández', software),
      P('Rafael Blanco', L('Programmer', 'Programador', 'Programador')),
    ] },
    { area: L('Simulation', 'Simulación', 'Simulação'), members: [
      P('Hiago Jacobs', L('Simulation', 'Simulación', 'Simulação')),
      P('Augusto Calfani', L('Software & Simulation', 'Software y simulación', 'Software e simulação')),
    ] },
    { area: L('Hardware & Navigation', 'Hardware y navegación', 'Hardware e navegação'), members: [
      P('Igor Nunes', L('Hardware & Navigation', 'Hardware y navegación', 'Hardware e navegação')),
      P('Gabriel da Silva', L('Hardware', 'Hardware', 'Hardware')),
      P('William Moraes', L('Navigation', 'Navegación', 'Navegação')),
    ] },
    { area: L('Organization & Outreach', 'Organización y divulgación', 'Organização e divulgação'), members: [
      P('Ahilen Mazondo', outreach),
      P('Martín Mattos', outreach),
    ] },
    { area: L('Junior Members', 'Integrantes junior', 'Integrantes júnior'), members: [
      P('Julieta Sarasúa'),
      P('Katherin Gonzáles'),
      P('Shency López'),
    ] },
  ],
  contactLabel: L('Contact:', 'Contacto:', 'Contato:'),
  contactEmails: [CONTACT_EMAIL, INSTITUTIONAL_EMAIL],
};
