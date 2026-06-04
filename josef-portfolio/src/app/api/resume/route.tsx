import { NextResponse } from 'next/server'
import ReactPDF, {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer'

const ACCENT = '#10b981'
const DARK = '#0f172a'
const GRAY = '#475569'
const LIGHT_GRAY = '#94a3b8'
const BG_LIGHT = '#f8fafc'
const BORDER = '#e2e8f0'

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    paddingTop: 0,
    paddingBottom: 32,
    paddingHorizontal: 0,
    fontSize: 9,
    color: DARK,
  },
  // Header band
  header: {
    backgroundColor: DARK,
    paddingHorizontal: 40,
    paddingTop: 32,
    paddingBottom: 28,
  },
  headerName: {
    fontSize: 26,
    fontWeight: 700,
    color: '#ffffff',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 11,
    color: ACCENT,
    fontWeight: 600,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  headerContactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  headerContact: {
    fontSize: 8.5,
    color: '#cbd5e1',
  },
  headerContactAccent: {
    fontSize: 8.5,
    color: ACCENT,
  },
  // Body
  body: {
    paddingHorizontal: 40,
    paddingTop: 24,
  },
  // Two-column layout
  twoCol: {
    flexDirection: 'row',
    gap: 24,
  },
  leftCol: {
    width: '62%',
  },
  rightCol: {
    width: '38%',
  },
  // Section
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 700,
    color: ACCENT,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 6,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: ACCENT,
    borderBottomStyle: 'solid',
  },
  // Experience entry
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  expRole: {
    fontSize: 10,
    fontWeight: 700,
    color: DARK,
  },
  expDate: {
    fontSize: 8,
    color: LIGHT_GRAY,
    fontWeight: 400,
  },
  expCompany: {
    fontSize: 9,
    color: GRAY,
    marginBottom: 4,
    fontWeight: 600,
  },
  bullet: {
    flexDirection: 'row',
    marginBottom: 2.5,
    paddingLeft: 4,
  },
  bulletDot: {
    width: 10,
    fontSize: 9,
    color: ACCENT,
    fontWeight: 700,
  },
  bulletText: {
    flex: 1,
    fontSize: 8.5,
    color: GRAY,
    lineHeight: 1.45,
  },
  expDivider: {
    marginBottom: 10,
  },
  // Project entry
  projectTitle: {
    fontSize: 9.5,
    fontWeight: 700,
    color: DARK,
    marginBottom: 1,
  },
  projectStack: {
    fontSize: 7.5,
    color: ACCENT,
    marginBottom: 3,
    fontWeight: 600,
  },
  projectDesc: {
    fontSize: 8.5,
    color: GRAY,
    lineHeight: 1.45,
    marginBottom: 4,
  },
  // Skills
  skillCategory: {
    marginBottom: 8,
  },
  skillCategoryName: {
    fontSize: 8.5,
    fontWeight: 700,
    color: DARK,
    marginBottom: 3,
  },
  skillPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 3,
  },
  skillPill: {
    backgroundColor: BG_LIGHT,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 2,
    fontSize: 7.5,
    color: GRAY,
  },
  // Education
  eduTitle: {
    fontSize: 9.5,
    fontWeight: 700,
    color: DARK,
    marginBottom: 1,
  },
  eduSub: {
    fontSize: 8.5,
    color: GRAY,
    marginBottom: 1,
  },
  eduDate: {
    fontSize: 8,
    color: LIGHT_GRAY,
  },
  // Summary
  summaryText: {
    fontSize: 9,
    color: GRAY,
    lineHeight: 1.55,
  },
  // Divider
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    borderBottomStyle: 'solid',
    marginBottom: 10,
  },
  // Availability badge
  badge: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#6ee7b7',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 8,
  },
  badgeText: {
    fontSize: 8,
    color: '#065f46',
    fontWeight: 600,
  },
})

function BulletItem({ text }: { text: string }) {
  return (
    <View style={styles.bullet}>
      <Text style={styles.bulletDot}>▸</Text>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  )
}

function ResumePDF() {
  return (
    <Document
      title="Josef S. Muronga — Resume"
      author="Josef S. Muronga"
      subject="Full-Stack Developer & Automation Engineer"
      keywords="React, Next.js, Python, Supabase, Automation, IT Infrastructure"
    >
      <Page size="A4" style={styles.page}>
        {/* ── HEADER ── */}
        <View style={styles.header}>
          <Text style={styles.headerName}>Josef S. Muronga</Text>
          <Text style={styles.headerTitle}>Full-Stack Developer · Automation Engineer · IT Infrastructure Specialist</Text>
          <View style={styles.headerContactRow}>
            <Text style={styles.headerContact}>📧 josefmuronga0@gmail.com</Text>
            <Text style={styles.headerContact}>📱 +264 81 476 8349</Text>
            <Text style={styles.headerContact}>📍 Windhoek, Namibia</Text>
            <Text style={styles.headerContactAccent}>github.com/james10902</Text>
            <Text style={styles.headerContactAccent}>linkedin.com/in/josef-muronga</Text>
          </View>
        </View>

        {/* ── BODY ── */}
        <View style={styles.body}>
          {/* Professional Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summaryText}>
              Results-driven Full-Stack Developer and Automation Engineer completing a BSc in Computing at the University of Namibia. Engineer of J.A.R.V.I.S. — a custom AI assistant system for intelligent task management, context parsing, and hardware diagnostic auditing. Proven track record shipping production React/Supabase applications, engineering Python-driven AI agents, and architecting automated systems that perform flawlessly under pressure. Combines deep systems-level thinking with clean, performant code architecture and Agile project leadership.
            </Text>
          </View>

          <View style={styles.twoCol}>
            {/* ── LEFT COLUMN ── */}
            <View style={styles.leftCol}>

              {/* Experience */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Work Experience</Text>

                {/* PM */}
                <View style={styles.expDivider}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expRole}>Project Manager</Text>
                    <Text style={styles.expDate}>Early 2026 – Present</Text>
                  </View>
                  <Text style={styles.expCompany}>University of Namibia (UNAM) · Windhoek, Namibia</Text>
                  <BulletItem text="Spearheaded cross-functional student developer teams for a core computing module, establishing sprint milestones and managing full project lifecycle deliverables." />
                  <BulletItem text="Served as formal liaison between development teams and university lecturers, ensuring stakeholder alignment and on-schedule delivery." />
                  <BulletItem text="Applied Agile/Scrum methodology — daily standups, retrospectives, and iterative delivery — resulting in full stakeholder sign-off." />
                </View>

                {/* ICT Lead */}
                <View style={styles.expDivider}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expRole}>ICT Registration Team Lead</Text>
                    <Text style={styles.expDate}>Jan 2025 – Jul 2025</Text>
                  </View>
                  <Text style={styles.expCompany}>University of Namibia (UNAM) · Windhoek, Namibia</Text>
                  <BulletItem text="Led the ICT registration team during peak enrollment cycles affecting thousands of students, collaborating directly with UNAM's central ICT department." />
                  <BulletItem text="Diagnosed and resolved real-time system bottlenecks, restructuring data entry workflows for both new and returning students." />
                  <BulletItem text="Achieved zero critical registration failures during peak enrollment with measurably improved data throughput and accuracy." />
                </View>

                {/* Verification Officer */}
                <View>
                  <View style={styles.expHeader}>
                    <Text style={styles.expRole}>Verification Officer</Text>
                    <Text style={styles.expDate}>Oct 2025 – Jan 2026</Text>
                  </View>
                  <Text style={styles.expCompany}>MDC Distribution Centre · Windhoek, Namibia</Text>
                  <BulletItem text="Oversaw physical and digital inventory tracking, auditing warehouse materials against strict distribution manifests for satellite center delivery." />
                  <BulletItem text="Implemented dual-verification protocols and maintained exhaustive audit trails, achieving 100% manifest accuracy with zero discrepancy reports." />
                  <BulletItem text="Synchronized logistics data with distribution teams, compiling comprehensive technical verification reports for management." />
                </View>
              </View>

              {/* Projects */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Key Projects</Text>

                <View style={{ marginBottom: 8 }}>
                  <Text style={styles.projectTitle}>Porky's Meat Market — Commercial Web Platform</Text>
                  <Text style={styles.projectStack}>React · Supabase · PostgreSQL · Tailwind CSS · Vercel</Text>
                  <Text style={styles.projectDesc}>
                    Production e-commerce platform for a Windhoek meat retailer. Real-time product catalog synced to cloud PostgreSQL, optimized CDN deployment for sub-second load times, mobile-first responsive UI.
                  </Text>
                  <Text style={{ fontSize: 7.5, color: ACCENT }}>🔗 porky-s-meat-market.vercel.app</Text>
                </View>

                <View style={{ marginBottom: 8 }}>
                  <Text style={styles.projectTitle}>Business Intelligence Dashboard</Text>
                  <Text style={styles.projectStack}>PowerBI · Excel Power Query · ETL · Data Modeling</Text>
                  <Text style={styles.projectDesc}>
                    ETL pipeline processing 10,000+ records across 6+ data sources. Interactive PowerBI dashboard with 15+ KPI visualizations, reducing manual reporting time by 70%.
                  </Text>
                </View>

                <View>
                  <Text style={styles.projectTitle}>J.A.R.V.I.S. AI Assistant & System Automations</Text>
                  <Text style={styles.projectStack}>Python · Core Automation Scripting · LLM API Orchestration · System Shell Integration</Text>
                  <Text style={styles.projectDesc}>
                    Custom-engineered AI assistant for intelligent task management, context parsing, and hardware diagnostic auditing. Multi-turn agent with robust exception handling, optimized CPU/RAM utilization, and clean context-retrieval mechanisms for structured troubleshooting logic.
                  </Text>
                </View>
              </View>

            </View>

            {/* ── RIGHT COLUMN ── */}
            <View style={styles.rightCol}>

              {/* Education */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Education</Text>
                <Text style={styles.eduTitle}>BSc in Computing</Text>
                <Text style={styles.eduSub}>University of Namibia (UNAM)</Text>
                <Text style={styles.eduDate}>2022 – Present · Windhoek, Namibia</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>✓ Available for Work</Text>
                </View>
              </View>

              {/* Technical Skills */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Technical Skills</Text>

                <View style={styles.skillCategory}>
                  <Text style={styles.skillCategoryName}>Languages</Text>
                  <View style={styles.skillPillRow}>
                    {['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3', 'Bash'].map(s => (
                      <Text key={s} style={styles.skillPill}>{s}</Text>
                    ))}
                  </View>
                </View>

                <View style={styles.skillCategory}>
                  <Text style={styles.skillCategoryName}>Frontend</Text>
                  <View style={styles.skillPillRow}>
                    {['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'].map(s => (
                      <Text key={s} style={styles.skillPill}>{s}</Text>
                    ))}
                  </View>
                </View>

                <View style={styles.skillCategory}>
                  <Text style={styles.skillCategoryName}>Backend & Cloud</Text>
                  <View style={styles.skillPillRow}>
                    {['Supabase', 'PostgreSQL', 'REST APIs', 'Netlify', 'Vercel'].map(s => (
                      <Text key={s} style={styles.skillPill}>{s}</Text>
                    ))}
                  </View>
                </View>

                <View style={styles.skillCategory}>
                  <Text style={styles.skillCategoryName}>Automation & AI</Text>
                  <View style={styles.skillPillRow}>
                    {['Python Automation', 'AI Agent Design', 'LLM APIs', 'ETL Pipelines', 'Power Query'].map(s => (
                      <Text key={s} style={styles.skillPill}>{s}</Text>
                    ))}
                  </View>
                </View>

                <View style={styles.skillCategory}>
                  <Text style={styles.skillCategoryName}>Systems & Infrastructure</Text>
                  <View style={styles.skillPillRow}>
                    {['IT Diagnostics', 'OS Deployment', 'Windows Server', 'Linux', 'Network Diagnostics'].map(s => (
                      <Text key={s} style={styles.skillPill}>{s}</Text>
                    ))}
                  </View>
                </View>

                <View style={styles.skillCategory}>
                  <Text style={styles.skillCategoryName}>Methodologies</Text>
                  <View style={styles.skillPillRow}>
                    {['Agile / Scrum', 'Git & GitHub', 'Project Management', 'Technical Writing'].map(s => (
                      <Text key={s} style={styles.skillPill}>{s}</Text>
                    ))}
                  </View>
                </View>
              </View>

              {/* Certifications / Achievements */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Highlights</Text>
                <BulletItem text="Engineered J.A.R.V.I.S. AI Assistant — custom automation system with LLM orchestration" />
                <BulletItem text="Led UNAM ICT Registration Team — zero failures during peak enrollment" />
                <BulletItem text="Shipped production app: porky-s-meat-market.vercel.app" />
                <BulletItem text="100% manifest accuracy as Verification Officer at MDC" />
              </View>

              {/* Languages */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Languages</Text>
                <BulletItem text="English — Professional Proficiency" />
                <BulletItem text="Oshiwambo — Native" />
              </View>

            </View>
          </View>
        </View>
      </Page>
    </Document>
  )
}

export async function GET() {
  try {
    const stream = await ReactPDF.renderToStream(<ResumePDF />)

    const chunks: Buffer[] = []
    for await (const chunk of stream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    }
    const pdfBuffer = Buffer.concat(chunks)

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Josef_S_Muronga_Resume.pdf"',
        'Content-Length': pdfBuffer.length.toString(),
        'Cache-Control': 'public, max-age=3600',
      },
    })
  } catch (error) {
    console.error('PDF generation error:', error)
    return new NextResponse('Failed to generate resume', { status: 500 })
  }
}
