import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

// Register a standard font (Helvetica is built-in, but we can register others if needed)
// For now, we'll use Helvetica as it's clean and standard.

const styles = StyleSheet.create({
    page: {
        paddingVertical: 28,
        paddingHorizontal: 36,
        fontFamily: 'Helvetica',
        backgroundColor: '#FFFFFF',
    },
    header: {
        marginBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#1e293b', // slate-800
        paddingBottom: 10,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1d4ed8', // blue-700
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 12,
        color: '#475569', // slate-600
        marginBottom: 8,
        fontWeight: 'bold',
    },
    contactRow: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: 15,
        fontSize: 9,
        color: '#64748b', // slate-500
    },
    section: {
        marginBottom: 9,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#1e293b', // slate-800
        borderBottomWidth: 0.5,
        borderBottomColor: '#cbd5e1', // slate-300
        marginBottom: 5,
        paddingBottom: 2,
        textTransform: 'uppercase',
    },
    jobContainer: {
        marginBottom: 7,
    },
    jobHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    jobTitle: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#0f172a', // slate-900
    },
    company: {
        fontSize: 10,
        color: '#1e293b', // slate-800
        fontStyle: 'italic',
    },
    date: {
        fontSize: 9,
        color: '#64748b', // slate-500
    },
    bulletPoint: {
        flexDirection: 'row',
        marginBottom: 2,
        paddingLeft: 5,
    },
    bullet: {
        width: 10,
        fontSize: 10,
        color: '#3b82f6', // blue-500
    },
    bulletText: {
        fontSize: 9,
        color: '#334155', // slate-700
        flex: 1,
        lineHeight: 1.3,
    },
    skillGroup: {
        marginBottom: 4,
    },
    skillTitle: {
        fontSize: 9,
        fontWeight: 'bold',
        color: '#1e293b', // slate-800
    },
    skillText: {
        fontSize: 9,
        color: '#334155', // slate-700
        lineHeight: 1.3,
    },
    summaryText: {
        fontSize: 9,
        color: '#334155', // slate-700
        lineHeight: 1.3,
        marginBottom: 4,
    },
});

const CVDocument = () => (
    <Document>
        <Page size="A4" style={styles.page}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.name}>Edgar Martínez</Text>
                <Text style={styles.title}>Demand Planning Executive</Text>
                <View style={styles.contactRow}>
                    <Text>adrian_0698@hotmail.com</Text>
                </View>
            </View>

            {/* Summary */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Summary</Text>
                <Text style={styles.summaryText}>
                    Demand planning professional with a strong background in data analytics and digital transformation, developing multi-year volume forecasts and scenario simulations for multiple US brands to support strategic decision-making across senior leadership.
                </Text>
            </View>

            {/* Digital Transformation */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Digital Transformation Background</Text>
                <Text style={styles.summaryText}>
                    Driving digital transformation through data-driven insights and automation. Specialized in implementing comprehensive data solutions through Excel automations (Macros, Power Query) and Power BI dashboards. Expert in transforming business processes with automated workflows using Power Automate and Python APIs. Proven track record of leveraging AI and advanced analytics to optimize business operations.
                </Text>
            </View>

            {/* Experience */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Professional Experience</Text>

                {/* Job 1 */}
                <View style={styles.jobContainer}>
                    <View style={styles.jobHeader}>
                        <View>
                            <Text style={styles.jobTitle}>Demand Planning Executive</Text>
                            <Text style={styles.company}>British American Tobacco | Accenture Acquisition</Text>
                        </View>
                        <Text style={styles.date}>Feb 2026 - Current</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Develop and manage demand forecasts for multiple US brands, providing insights on product volume behavior from the current year and up to 5 years ahead.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Deliver scenario simulation analyses and strategic insights to Sr Directors across multiple areas and markets to support long-term business planning.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Collaborate cross-functionally to align volume projections with commercial strategy and market dynamics.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Estimate the volume impact of market events, such as tax changes, proposed regulations and competitor product launches, using price elasticity and scenario assumptions, and deliver results to Forecasting and Finance.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Documented the impact-assessment process as a step-by-step guide so the analysis can be repeated consistently across categories.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Co-developed AI-assisted HTML dashboards, used by and presented to senior leadership, that consolidate annual sales and share of market for every tobacco and nicotine category (traditional oral, cigarettes, modern oral and vapor), with competitor benchmarking.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Delivered executive-level insight now used across Forecasting, Trade Marketing, Logistics and Supply Chain, tracking performance and price movements at national, industry, state, brand and product-line level with year-to-date, monthly and weekly views.</Text>
                    </View>
                </View>

                {/* Job 2 */}
                <View style={styles.jobContainer}>
                    <View style={styles.jobHeader}>
                        <View>
                            <Text style={styles.jobTitle}>Marketing Materials Project Manager</Text>
                            <Text style={styles.company}>British American Tobacco | Accenture Acquisition</Text>
                        </View>
                        <Text style={styles.date}>Feb 2025 - Feb 2026</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Responsible for the execution of POS marketing materials for the operations field with over 300K stores in North America.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Developed Power BI dashboards integrating Salesforce data to track field activity and material performance, delivering actionable insights for key stakeholders.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Successfully managed over 20 POS campaigns with an average project value of $250,000 US dollars.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Coordinating cross-functional teams with 6 different stakeholders.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Managed timelines, asset approvals, and vendor deliverables while maintaining quality standards.</Text>
                    </View>
                </View>

                {/* Job 3 */}
                <View style={styles.jobContainer}>
                    <View style={styles.jobHeader}>
                        <View>
                            <Text style={styles.jobTitle}>Trade Marketing Operations Analyst</Text>
                            <Text style={styles.company}>British American Tobacco</Text>
                        </View>
                        <Text style={styles.date}>Oct 2023 - Jan 2025</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Work alongside the Operations Field to support Regional and Strategic Accounts in the US.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Improve Internal and External Business Operation Performance.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Data Analysis and Insights using Power BI and Power Query.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Execution of Mass Material Orders for the field.</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>Warehouse Account Management.</Text>
                    </View>
                </View>
            </View>

            {/* Skills */}
            <View style={styles.section} wrap={false}>
                <Text style={styles.sectionTitle}>Skills</Text>

                <View style={styles.skillGroup}>
                    <Text style={styles.skillText}>
                        <Text style={styles.skillTitle}>Digital Transformation & Data Analytics: </Text>
                        Artificial Intelligence (AI), Python, Power BI, Power Query, SQL, Data Analysis, Excel Automation, Data Visualization, AI-assisted HTML Dashboards
                    </Text>
                </View>

                <View style={styles.skillGroup}>
                    <Text style={styles.skillText}>
                        <Text style={styles.skillTitle}>Business Tools & Platforms: </Text>
                        Salesforce, SAP, Kinaxis, MicroStrategy
                    </Text>
                </View>

                <View style={styles.skillGroup}>
                    <Text style={styles.skillText}>
                        <Text style={styles.skillTitle}>Forecasting & Planning: </Text>
                        Demand Forecasting, Scenario Planning, Price Elasticity Analysis, Market Impact Assessment, Market Share & Competitive Analysis
                    </Text>
                </View>

                <View style={styles.skillGroup}>
                    <Text style={styles.skillText}>
                        <Text style={styles.skillTitle}>Languages: </Text>
                        English (C2), Spanish (Native)
                    </Text>
                </View>
            </View>
        </Page>
    </Document>
);

export default CVDocument;
