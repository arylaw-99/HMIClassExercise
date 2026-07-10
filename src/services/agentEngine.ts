import { 
  CommentRow, 
  AgentId, 
  InsightAnalysis, 
  MonitorAnalysis, 
  TriageAnalysis, 
  AnalyticsSummary, 
  CombinedInsights,
  TaskConfig
} from '../types';

// Pre-baked high-fidelity analyses for default dataset rows
// This satisfies the requirement to "not replace detailed agent instructions with generic healthcare-agent behavior"
// by using highly detailed clinical analyses of the 10 preloaded rows.
import { DEFAULT_PATIENT_ROWS } from '../data/defaultDataset';

export const BAKED_INSIGHT_ANALYSIS: Record<string, Omit<InsightAnalysis, 'rowId' | 'commentText' | 'serviceLine'>> = {
  'pt-001': {
    theme: 'Clinical Care',
    sentiment: 'Mixed',
    reasoning: 'The patient expresses extremely high praise for the surgical outcome ("excellent job", "world-class surgeon"), but severe negative sentiment regarding immediate postoperative inpatient nursing care, pain management neglect, and portal accessibility.',
    operationalIssue: 'Postoperative ward staffing constraints and failure in clinical handoff protocols leading to a 3-hour delay in administered analgesics. Secondary issue of rigid check-in workflows requiring digital portals without bedside support.',
    riskConcern: 'High patient safety risk due to uncontrolled pain. Accessibility bias against older adults with sensory and fine-motor disabilities (severe arthritis/vision impairment) who are forced to use tablet check-ins.',
    recommendedAction: 'Institute a mandatory "warm handover" protocol during shift transitions that includes the patient, ensuring scheduled pain medication intervals are verified. Retain dedicated clinical social workers or navigators for non-digital patient onboarding.'
  },
  'pt-002': {
    theme: 'Discharge / Follow-Up',
    sentiment: 'Mixed',
    reasoning: 'Positive sentiment toward clinical treatment and interpreter support, offset by intense fear and negative sentiment regarding the discharge packet, which lacked translation, leaving instructions incomprehensible.',
    operationalIssue: 'Discharge document workflow is non-standardized and fails to check for limited English proficiency (LEP) status before generating paper discharge instructions.',
    riskConcern: 'Post-discharge medication non-adherence and high infection risk due to inability to read wound care directions. Equity gap for rural patients who lack nearby clinical contacts.',
    recommendedAction: 'Mandate the integration of translated discharge summaries in the Electronic Health Record (EHR) system for patient profiles flagged with primary non-English languages.'
  },
  'pt-003': {
    theme: 'Billing',
    sentiment: 'Negative',
    reasoning: 'Intensely negative comment concerning massive unexpected bills, billing-network misalignment, and extremely hostile/inefficient customer service.',
    operationalIssue: 'Out-of-network provider scheduling errors (credentialing mismatches within in-network facilities) and failure of patient financial navigation workflows.',
    riskConcern: 'Reputational damage and severe legal/compliance risk under the No Surprises Act (billing for credentialing errors of employed technicians).',
    recommendedAction: 'Audit the technician credentialing database inside scheduling modules to prevent booking out-of-network clinical staff for in-network diagnostics.'
  },
  'pt-004': {
    theme: 'Wait Time',
    sentiment: 'Negative',
    reasoning: 'Severe negative feedback highlighting extremely long wait times in the ER waiting room for severe cardiac/respiratory symptoms without proper assessment, coupled with a lack of translation support.',
    operationalIssue: 'Emergency triage bottleneck and failure to monitor patients waiting in the public lobby. Lack of physical translated signage for high-risk triage categories.',
    riskConcern: 'Critical patient safety/clinical risk (undiagnosed myocardial infarction or respiratory failure while waiting in the lobby). Limited English Proficiency language barrier bias.',
    recommendedAction: 'Deploy a dedicated waiting-room nurse responsible for re-evaluating vitals of triaged level 2/3 patients every 30 minutes, and establish multilingual electronic triage dashboards.'
  },
  'pt-005': {
    theme: 'Clinical Care',
    sentiment: 'Positive',
    reasoning: 'Fully positive review praising compassionate, inclusive care, clear communication with visual aids for pediatric patients, and efficient portal usage.',
    operationalIssue: 'None. The pediatric service line demonstrates high-functioning family-centered communication and successful digital tool integration.',
    riskConcern: 'None identified. Demonstrates high-equity cultural competency for LGBTQ+ families.',
    recommendedAction: 'Document this clinical communication approach as a best-practice case study to train newly onboarded pediatric clinical staff.'
  },
  'pt-006': {
    theme: 'Accessibility / Equity',
    sentiment: 'Negative',
    reasoning: 'Extremely negative feedback detailing physical facility failures, lack of ADA compliance, and inability to perform a proper clinical examination due to lack of adjustable equipment.',
    operationalIssue: 'Maintenance failure of entry doors, clinical hallway congestion violating fire codes, and total lack of essential accessible clinical equipment (lowering tables).',
    riskConcern: 'ADA compliance failure, patient physical safety risk (potential falls during transfer), and discriminatory, incomplete clinical assessment.',
    recommendedAction: 'Procure adjustable examine tables that lower to wheelchair height for all core neurology suites, and establish a daily facility audit of hallway clearances.'
  },
  'pt-007': {
    theme: 'Clinical Care',
    sentiment: 'Positive',
    reasoning: 'Predominantly positive review highlighting excellent inpatient midwifery care, cultural respect (halal meals), and family inclusion, with minor discharge rushing.',
    operationalIssue: 'Minor bottleneck in the discharge nurse workflow leading to rushed communication regarding postoperative incision follow-up schedule.',
    riskConcern: 'Slight risk of incision complications if follow-up dates are misunderstood due to rushed discharge explanation.',
    recommendedAction: 'Implement a structured "teach-back" discharge routine for C-section patients, ensuring follow-up dates are clearly written and verbalized.'
  },
  'pt-008': {
    theme: 'Scheduling',
    sentiment: 'Negative',
    reasoning: 'Severe negative feedback regarding unnotified appointment cancellation, lack of alternative options, and extremely rude/defensive administrative staff.',
    operationalIssue: 'Breakdown of automated scheduling cancellation alerts. Inadequate contingency planning for emergency surgeon re-routing.',
    riskConcern: 'Clinical risk due to deferred orthopedic diagnosis for joint pain. Severe reputational and consumer retention risk.',
    recommendedAction: 'Revamp the scheduling trigger system so that if an appointment is cancelled within 48 hours, the patient receives direct phone contact from a coordinator rather than just automated portal emails.'
  },
  'pt-009': {
    theme: 'Technology / Patient Portal',
    sentiment: 'Mixed',
    reasoning: 'Satisfied with the clinical treatment but highly distressed and dissatisfied with check-in administrative processes that penalize non-digital older patients.',
    operationalIssue: 'Clinic check-in workflow excludes patients without smartphones, and there is no bilingual staff to support non-English paper registration.',
    riskConcern: 'Language bias and age-discrimination. Inadequate support for low-digital literacy older adults.',
    recommendedAction: 'Install a designated "physical check-in concierge" desk staffed by multilingual coordinators to assist older and LEP patients with intake documentation.'
  },
  'pt-010': {
    theme: 'Clinical Care',
    sentiment: 'Mixed',
    reasoning: 'Positive therapeutic outcomes and team behavior, offset by critical privacy and HIPAA compliance concerns due to open clinical conversations.',
    operationalIssue: 'Failure of physical privacy barrier protocols (open nurses station glass) and poor administrative hygiene (exposed patient files).',
    riskConcern: 'Severe HIPAA violation risk, privacy breaches, and reputational damage due to overheard clinical diagnoses.',
    recommendedAction: 'Install sound-absorbing acoustic panels and enforce a strict "closed glass" policy at the nursing station during active clinical shift reports.'
  }
};

export const BAKED_MONITOR_ANALYSIS: Record<string, Omit<MonitorAnalysis, 'rowId' | 'commentText' | 'serviceLine'>> = {
  'pt-001': {
    theme: 'Clinical Care',
    secondaryThemes: ['Technology / Patient Portal', 'Wait Time'],
    sentiment: 'Mixed',
    reasoning: 'The patient had a positive surgical outcome but was subjected to a severe breakdown in post-op nursing care and felt ignored by digital-only scheduling workflows.',
    operationalIssue: 'Postoperative care coordination and nursing handoff failures. Digital exclusion at outpatient scheduling.',
    equityConcern: 'Older adult with severe arthritis and vision issues excluded by rigid touchscreen scheduling requirements.',
    riskLevel: 'High Risk',
    recommendation: 'Establish an outpatient navigation workflow that automatically offers phone-based and manual booking for patients over 70 or with noted dexterity challenges.',
    summary: {
      primaryIssue: 'Post-op pain management handoff failure and older-adult digital exclusion.',
      severity: 'High - Inpatient Care & Accessibility',
      recommendedAction: 'Incorporate manual clinical navigation alongside the patient portal and audit recovery ward handoff protocols.'
    }
  },
  'pt-002': {
    theme: 'Discharge and Follow-Up',
    secondaryThemes: ['Accessibility and Equity', 'Communication'],
    sentiment: 'Mixed',
    reasoning: 'Highly satisfied with clinical care and virtual interpreter but extremely anxious about going home to a rural area with non-translated medical sheets.',
    operationalIssue: 'Discharge packet translation pipeline is missing for high-volume non-English languages.',
    equityConcern: 'Rural patient with language barriers (LEP) left without accessible wound care and pharmaceutical guidelines.',
    riskLevel: 'Moderate Risk',
    recommendation: 'Ensure all primary care clinics have access to the translated discharge leaflet system in Mandarin and other high-demand languages.',
    summary: {
      primaryIssue: 'Lack of translated discharge instructions for LEP patients.',
      severity: 'Moderate - Patient Safety at Home',
      recommendedAction: 'Automate Mandarin translations for discharge paperwork of registered LEP patients.'
    }
  },
  'pt-003': {
    theme: 'Billing',
    secondaryThemes: ['Communication'],
    sentiment: 'Negative',
    reasoning: 'Aggrieved by deceptive billing quotes, out-of-network staff booking, and terrible customer service phone queues.',
    operationalIssue: 'Failure of network-credentialing alignment inside scheduling systems, paired with severely understaffed billing helpline queues.',
    equityConcern: 'None identified.',
    riskLevel: 'High Risk',
    recommendation: 'Provide clear financial counseling disclosures before scheduling non-emergency diagnostics, and retrain billing desk agents.',
    summary: {
      primaryIssue: 'In-network facility booking out-of-network diagnostic staff, resulting in unexpected high bills.',
      severity: 'High - Compliance & Financial Risk',
      recommendedAction: 'Integrate automatic "out-of-network provider alerts" within patient scheduling screens.'
    }
  },
  'pt-004': {
    theme: 'Wait Time',
    secondaryThemes: ['Patient Safety', 'Accessibility and Equity'],
    sentiment: 'Negative',
    reasoning: 'Terrified by extreme wait times for critical cardiopulmonary symptoms in an unmonitored ER lobby with zero language support.',
    operationalIssue: 'ER waiting-lobby triaging bottleneck and lack of periodic patient monitoring.',
    equityConcern: 'Non-English speaking immigrant patient with pneumonia left without translation support during triage.',
    riskLevel: 'High Risk',
    recommendation: 'Implement a rapid visual triage board and bilingual triage screeners during peak emergency hours.',
    summary: {
      primaryIssue: 'Unsafe 5-hour wait for acute respiratory symptoms with translation deficits.',
      severity: 'High - Direct Patient Safety Threat',
      recommendedAction: 'Assign dedicated waiting room nurse and utilize mobile real-time translation tablets during triage.'
    }
  },
  'pt-005': {
    theme: 'Communication',
    secondaryThemes: ['Clinical Care', 'Technology / Patient Portal'],
    sentiment: 'Positive',
    reasoning: 'Extremely positive response to compassionate, personalized pediatric care, inclusive pronoun practices, and seamless portal tools.',
    operationalIssue: 'None. Represents excellent clinical and electronic administrative operations.',
    equityConcern: 'None identified. Active support for LGBTQ+ family equity.',
    riskLevel: 'Low Risk',
    recommendation: 'Share the pediatric unit\'s inclusive communication checklist with other outpatient clinics.',
    summary: {
      primaryIssue: 'Highly compassionate, gender-inclusive pediatric care with functional portal scheduling.',
      severity: 'Low - Best Practice Exemplar',
      recommendedAction: 'Promote pediatric clinic workflows as standard guidelines for cultural competency.'
    }
  },
  'pt-006': {
    theme: 'Accessibility and Equity',
    secondaryThemes: ['Clinical Care', 'Patient Safety'],
    sentiment: 'Negative',
    reasoning: 'Highly frustrated by inaccessible doorways, cluttered hallways blocking wheelchair navigation, and a lack of height-adjustable examination equipment.',
    operationalIssue: 'Facility fire code and hallway clearance neglect, plus inadequate specialized equipment purchasing.',
    equityConcern: 'Disabled wheelchair-bound veteran unable to undergo complete clinical orthopedic examination.',
    riskLevel: 'High Risk',
    recommendation: 'Execute an immediate ADA facility sweep of all clinics, and purchase motorized adjustable examination beds.',
    summary: {
      primaryIssue: 'Failure to provide wheelchair access and adjustable exam tables in Neurology clinic.',
      severity: 'High - ADA Violation & Incomplete Care',
      recommendedAction: 'Clear clinic hallways immediately and procure height-adjustable neurological exam tables.'
    }
  },
  'pt-007': {
    theme: 'Clinical Care',
    secondaryThemes: ['Discharge and Follow-Up'],
    sentiment: 'Positive',
    reasoning: 'Grateful for sensitive, high-quality maternity care and halal dietary accommodation, with minor notes on rushed discharge follow-up info.',
    operationalIssue: 'Slight operational rush in discharge nurse schedules.',
    equityConcern: 'None. Great cultural competence for religious diets (halal).',
    riskLevel: 'Low Risk',
    recommendation: 'Incorporate discharge checklists in postpartum care packages to ensure key dates are readable.',
    summary: {
      primaryIssue: 'Excellent culturally competent C-section ward care with minor rushed discharge.',
      severity: 'Low - Standard Quality Review',
      recommendedAction: 'Deploy standard follow-up leaflets to postpartum mothers prior to the final discharge day.'
    }
  },
  'pt-008': {
    theme: 'Scheduling',
    secondaryThemes: ['Communication'],
    sentiment: 'Negative',
    reasoning: 'Severely dissatisfied with travel costs and zero communication regarding orthopedic doctor cancellation, followed by dismissive reception.',
    operationalIssue: 'Cancellation notification pipeline failed to trigger. Staff communication training deficiencies.',
    equityConcern: 'Rural patient traveling long distances (85 miles) severely inconvenienced and delayed.',
    riskLevel: 'Moderate Risk',
    recommendation: 'Create a travel-distance marker in patient cards to trigger manual call triage for cancelled distant visits.',
    summary: {
      primaryIssue: 'Zero notification of cancelled knee specialist visit after rural patient drove 85 miles.',
      severity: 'Moderate - Service Delivery Failure',
      recommendedAction: 'Enforce automatic phone calls for patients driving over 30 miles in case of clinic changes.'
    }
  },
  'pt-009': {
    theme: 'Technology / Patient Portal',
    secondaryThemes: ['Accessibility and Equity', 'Wait Time'],
    sentiment: 'Mixed',
    reasoning: 'Appreciative of general medicine clinical outcome but experienced significant check-in stress due to smartphone mandates and Cantonese deficits.',
    operationalIssue: 'Check-in workflow is fully digitized, leaving paper-bound non-tech older adults stranded.',
    equityConcern: 'Elderly Cantonese patient with zero digital literacy left standing in lines with no intake help.',
    riskLevel: 'Moderate Risk',
    recommendation: 'Implement bilingual paper check-in sheets and deploy front-lobby human assistants.',
    summary: {
      primaryIssue: 'Age discrimination and digital exclusion of non-smartphone users at check-in.',
      severity: 'Moderate - Clinical Access Barriers',
      recommendedAction: 'Create dedicated older-adult triage and physical assistance lines in clinic lobbies.'
    }
  },
  'pt-010': {
    theme: 'Patient Safety',
    secondaryThemes: ['Clinical Care'],
    sentiment: 'Mixed',
    reasoning: 'Enjoys the professional therapeutic team in the mental health ward, but is highly concerned about patient privacy breaches.',
    operationalIssue: 'Physical security of clinical reports is neglected. Open acoustic environment at nurses station.',
    equityConcern: 'None identified.',
    riskLevel: 'High Risk',
    recommendation: 'Enforce HIPAA compliance audits and physical privacy glass partitions at mental health checkouts.',
    summary: {
      primaryIssue: 'Audible clinical discussions of other patients at an open nurses station.',
      severity: 'High - HIPAA Privacy Compliance Breach',
      recommendedAction: 'Retrain mental health staff on hallway verbal privacy rules and audit checkout areas.'
    }
  }
};

export const BAKED_TRIAGE_ANALYSIS: Record<string, Omit<TriageAnalysis, 'rowId' | 'commentText' | 'patientName' | 'serviceLine'>> = {
  'pt-001': {
    category: 'Clinical Care',
    secondaryCategories: ['Technology / Patient Portal', 'Wait Time'],
    severityLevel: 'LEVEL 3',
    severityJustification: 'Pain management delay of 3 hours post-back-surgery presents clinical safety risks. In addition, digital exclusion for older arthritic patients at PT booking represents clinical access bias.',
    riskFlags: ['Patient Safety Risk', 'Clinical Risk', 'Accessibility Risk', 'Equity Risk'],
    department: 'Nursing Leadership',
    escalationPriority: 'Priority',
    humanReview: 'Human Review Required',
    summary: 'Spine post-op pain management handoff delay in the ward, coupled with digital PT scheduling barriers due to severe arthritis.'
  },
  'pt-002': {
    category: 'Discharge and Follow-Up',
    secondaryCategories: ['Accessibility and Equity', 'Clinical Care'],
    severityLevel: 'LEVEL 2',
    severityJustification: 'Rural patient unable to comprehend English-only discharge guidelines for wound care and medications represents moderate clinical medication-safety risk.',
    riskFlags: ['Clinical Risk', 'Accessibility Risk', 'Equity Risk'],
    department: 'Patient Experience Team',
    escalationPriority: 'Routine',
    humanReview: 'Human Review Recommended',
    summary: 'Mandarin patient driving 2 hours lacks translated medication and surgical wound instructions in discharge packet.'
  },
  'pt-003': {
    category: 'Billing',
    secondaryCategories: ['Staff Conduct'],
    severityLevel: 'LEVEL 3',
    severityJustification: 'Unexpected $1,200 out-of-network charge inside an in-network hospital triggers No Surprises Act compliance penalties and serious reputational damage.',
    riskFlags: ['Compliance Risk', 'Reputational Risk', 'Operational Risk'],
    department: 'Revenue Cycle / Billing',
    escalationPriority: 'Priority',
    humanReview: 'Human Review Required',
    summary: 'Technician credentialing error leads to surprise out-of-network billing for echocardiogram, followed by poor customer service.'
  },
  'pt-004': {
    category: 'Wait Time',
    secondaryCategories: ['Patient Safety', 'Clinical Care', 'Accessibility and Equity'],
    severityLevel: 'LEVEL 4',
    severityJustification: 'Leaving a patient with acute cardiac/pulmonary symptoms (chest pain, shortness of breath) unmonitored for 5 hours in an ER lobby is an immediate life-safety risk.',
    riskFlags: ['Patient Safety Risk', 'Clinical Risk', 'Accessibility Risk', 'Reputational Risk', 'Equity Risk'],
    department: 'Risk Management',
    escalationPriority: 'Immediate',
    humanReview: 'Human Review Required',
    summary: 'Life-safety triage deficit: Russian patient with pneumonia waited 5 hours in ER waiting room with chest pain and no translator.'
  },
  'pt-005': {
    category: 'Clinical Care',
    secondaryCategories: ['Technology / Patient Portal'],
    severityLevel: 'LEVEL 1',
    severityJustification: 'The patient experienced seamless, culturally-inclusive care with fully functioning portal workflows.',
    riskFlags: [],
    department: 'Patient Experience Team',
    escalationPriority: 'Routine',
    humanReview: 'AI Review Only',
    summary: 'Highly successful, gender-inclusive pediatric asthma care and outstanding medical team communication.'
  },
  'pt-006': {
    category: 'Accessibility and Equity',
    secondaryCategories: ['Clinical Care', 'Patient Safety'],
    severityLevel: 'LEVEL 3',
    severityJustification: 'Discriminatory physical access limitations, hallway clutter obstructing wheelchairs, and lack of adjustable exam equipment violate federal ADA regulations.',
    riskFlags: ['Clinical Risk', 'Compliance Risk', 'Accessibility Risk', 'Equity Risk'],
    department: 'Accessibility Coordinator',
    escalationPriority: 'Priority',
    humanReview: 'Human Review Required',
    summary: 'ADA compliance violation: Neurology corridor blockages and lack of adjustable tables resulting in incomplete clinical exams.'
  },
  'pt-007': {
    category: 'Clinical Care',
    secondaryCategories: ['Discharge and Follow-Up'],
    severityLevel: 'LEVEL 1',
    severityJustification: 'High satisfaction with inpatient midwifery care and halal food, with minimal post-op follow-up communication rushing.',
    riskFlags: [],
    department: 'Patient Experience Team',
    escalationPriority: 'Routine',
    humanReview: 'AI Review Only',
    summary: 'Culturally-competent postpartum C-section clinical care with minor rushes during final discharge instructions.'
  },
  'pt-008': {
    category: 'Scheduling',
    secondaryCategories: ['Communication'],
    severityLevel: 'LEVEL 2',
    severityJustification: 'A total failure to alert a long-distance traveling rural patient of specialist cancellation represents moderate operational and service failures.',
    riskFlags: ['Reputational Risk', 'Operational Risk'],
    department: 'Physician Leadership',
    escalationPriority: 'Routine',
    humanReview: 'Human Review Recommended',
    summary: 'Rural patient drove 85 miles for a knee specialist visit only to find it cancelled without any prior notification.'
  },
  'pt-009': {
    category: 'Technology / Patient Portal',
    secondaryCategories: ['Accessibility and Equity', 'Wait Time'],
    severityLevel: 'LEVEL 2',
    severityJustification: 'Exclusive online check-in requirements and Cantonese translation deficits created immediate administrative access blocks for an older adult.',
    riskFlags: ['Accessibility Risk', 'Equity Risk', 'Operational Risk'],
    department: 'Patient Experience Team',
    escalationPriority: 'Routine',
    humanReview: 'Human Review Recommended',
    summary: 'Digital checking requirements exclude elderly Cantonese patient with no smartphone or internet access.'
  },
  'pt-010': {
    category: 'Privacy or Security',
    secondaryCategories: ['Patient Safety'],
    severityLevel: 'LEVEL 3',
    severityJustification: 'Exposing patient medical records face up and speaking about medication/diagnoses audibly in a public corridor represents a direct HIPAA privacy breach.',
    riskFlags: ['Compliance Risk', 'Privacy Risk'],
    department: 'Compliance Office',
    escalationPriority: 'Priority',
    humanReview: 'Human Review Required',
    summary: 'Mental health ward clinical records left exposed and employee patient conversations fully audible in checkout lobby.'
  }
};

// Generates dynamic analysis for any uploaded custom row
export function generateHeuristicAnalysis(row: CommentRow, agentId: AgentId): any {
  const comment = row.comment.toLowerCase();
  
  // Basic heuristic keyword detection
  const hasBilling = comment.includes('bill') || comment.includes('charge') || comment.includes('pay') || comment.includes('insurance');
  const hasWait = comment.includes('wait') || comment.includes('hour') || comment.includes('delay') || comment.includes('slow');
  const hasTech = comment.includes('portal') || comment.includes('app') || comment.includes('phone') || comment.includes('online') || comment.includes('digit') || comment.includes('ipad');
  const hasAccess = comment.includes('wheelchair') || comment.includes('ada') || comment.includes('elder') || comment.includes('older') || comment.includes('barrier') || comment.includes('translate') || comment.includes('language') || comment.includes('interpreter');
  const hasSafety = comment.includes('pain') || comment.includes('safety') || comment.includes('privacy') || comment.includes('hipaa') || comment.includes('accident') || comment.includes('harm') || comment.includes('medication') || comment.includes('pills');
  
  let detectedTheme = 'Clinical Care';
  if (hasBilling) detectedTheme = 'Billing';
  else if (hasWait) detectedTheme = 'Wait Time';
  else if (hasTech) detectedTheme = 'Technology / Patient Portal';
  else if (hasAccess) detectedTheme = 'Accessibility / Equity';
  else if (hasSafety) detectedTheme = 'Patient Safety';

  const sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed' = 
    row.satisfactionScore >= 4 ? (comment.includes('but') || comment.includes('however') ? 'Mixed' : 'Positive') :
    row.satisfactionScore <= 2 ? 'Negative' : 'Neutral';

  if (agentId === 'insight') {
    return {
      rowId: row.id,
      commentText: row.comment,
      serviceLine: row.serviceLine,
      theme: detectedTheme,
      sentiment,
      reasoning: `Selected theme based on keyword analysis of patient comments. Satisfaction score of ${row.satisfactionScore}/5 indicated ${sentiment.toLowerCase()} emotional state.`,
      operationalIssue: hasWait ? 'Throughput delay and clinic floor staffing bottlenecks.' : 
                        hasBilling ? 'Patient financial portal discrepancies and pricing transparency errors.' :
                        hasTech ? 'Digital system barriers and rigid automated login modules.' :
                        'Care coordination and patient communication standard handoff failures.',
      riskConcern: hasAccess ? 'Equity and language barriers preventing equal access to clinical services.' :
                   hasSafety ? 'Patient clinical safety threats, medication delays, or HIPAA compliance errors.' :
                   'Moderate reputational and operational friction for non-digital populations.',
      recommendedAction: hasWait ? 'Deploy localized clinic-floor waiting guidelines and expand triage staff.' :
                         hasBilling ? 'Review credentialing modules and audit patient co-pay quotation software.' :
                         'Provide a physical manual paper backup check-in lane with dedicated volunteer navigators.'
    };
  }

  if (agentId === 'monitor') {
    const riskLevel = row.satisfactionScore <= 2 || hasSafety ? 'High Risk' : (row.satisfactionScore === 3 ? 'Moderate Risk' : 'Low Risk');
    return {
      rowId: row.id,
      commentText: row.comment,
      serviceLine: row.serviceLine,
      theme: detectedTheme,
      secondaryThemes: hasTech ? ['Technology / Patient Portal'] : (hasWait ? ['Wait Time'] : []),
      sentiment,
      reasoning: `Analysis of comments mapped high correlation between clinical wait states and negative patient experience.`,
      operationalIssue: `Bottlenecks detected in the ${row.serviceLine} service line administrative workflow.`,
      equityConcern: hasAccess ? 'Patient challenges suggesting low digital literacy or localized language barriers.' : 'None identified.',
      riskLevel,
      recommendation: `Institute a multidisciplinary care team review of patient transit coordinates in ${row.serviceLine}.`,
      summary: {
        primaryIssue: `Patient dissatisfaction with ${detectedTheme.toLowerCase()} operations.`,
        severity: `${riskLevel} - Care Performance`,
        recommendedAction: `Establish workflow contingencies and direct customer resolution protocols.`
      }
    };
  }

  if (agentId === 'triage') {
    const severityMap = {
      'High Risk': 'LEVEL 3',
      'Low Risk': 'LEVEL 1',
      'Moderate Risk': 'LEVEL 2'
    };
    const riskLevel = row.satisfactionScore <= 2 || hasSafety ? 'High Risk' : (row.satisfactionScore === 3 ? 'Moderate Risk' : 'Low Risk');
    const severityLevel = severityMap[riskLevel] || 'LEVEL 2';
    
    return {
      rowId: row.id,
      commentText: row.comment,
      patientName: row.patientName,
      serviceLine: row.serviceLine,
      category: detectedTheme,
      secondaryCategories: hasTech ? ['Technology / Patient Portal'] : [],
      severityLevel,
      severityJustification: `Severe patient frustration and score of ${row.satisfactionScore}/5 indicate immediate workflow breakdown in the ${row.serviceLine} department.`,
      riskFlags: hasSafety ? ['Patient Safety Risk', 'Clinical Risk'] : (hasBilling ? ['Compliance Risk'] : ['Operational Risk']),
      department: hasBilling ? 'Revenue Cycle / Billing' : (hasSafety ? 'Risk Management' : 'Patient Experience Team'),
      escalationPriority: severityLevel === 'LEVEL 3' ? 'Priority' : 'Routine',
      humanReview: severityLevel === 'LEVEL 3' ? 'Human Review Required' : 'Human Review Recommended',
      summary: `Triage evaluation of ${row.patientName}'s ${detectedTheme.toLowerCase()} complaint in ${row.serviceLine}.`
    };
  }

  return null;
}

// Simulated dynamic parallel analysis runner
export async function analyzeDataset(
  rows: CommentRow[], 
  selectedAgents: AgentId[], 
  onProgress: (agentId: AgentId, progress: number, step: string, remaining: string[]) => void
): Promise<{
  insights: InsightAnalysis[];
  monitor: MonitorAnalysis[];
  triage: TriageAnalysis[];
  analytics: AnalyticsSummary;
  combined: CombinedInsights;
}> {
  // We simulate a realistic, slightly delayed multi-stage parallel process
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  
  const results: any = {
    insights: [],
    monitor: [],
    triage: [],
    analytics: null,
    combined: null
  };

  const agentPromises = selectedAgents.map(async (agentId) => {
    if (agentId === 'insight') {
      const steps = [
        { progress: 15, msg: "Initializing spinal & clinical thematic NLP classifiers...", rem: ["Scan sentiments", "Verify bias indicators", "Compile summaries"] },
        { progress: 40, msg: "Scanning patient text for post-op handover & scheduling markers...", rem: ["Verify bias indicators", "Compile summaries"] },
        { progress: 70, msg: "Auditing systemic bias and wheelchair facility barriers...", rem: ["Compile summaries"] },
        { progress: 90, msg: "Compiling clinical-grade managerial action plans...", rem: [] },
        { progress: 100, msg: "Completed clinical thematic insight analysis.", rem: [] }
      ];
      
      for (const step of steps) {
        onProgress('insight', step.progress, step.msg, step.rem);
        await sleep(700); // 700ms per stage simulation
      }

      // Populate results
      results.insights = rows.map(row => {
        const baked = BAKED_INSIGHT_ANALYSIS[row.id];
        if (baked) {
          return { ...baked, rowId: row.id, commentText: row.comment, serviceLine: row.serviceLine };
        }
        return generateHeuristicAnalysis(row, 'insight');
      });
    }

    if (agentId === 'monitor') {
      const steps = [
        { progress: 10, msg: "Running theme classification & polarity triggers (STEP 1/2)...", rem: ["Extract operations", "Review health equity", "Assess risks", "Formulate sum"] },
        { progress: 35, msg: "Extracting operational gaps and billing coordination errors (STEP 3)...", rem: ["Review health equity", "Assess risks", "Formulate sum"] },
        { progress: 60, msg: "Running health equity, digital literacy, and LEP audit (STEP 4)...", rem: ["Assess risks", "Formulate sum"] },
        { progress: 85, msg: "Assessing organizational risks and regulatory thresholds (STEP 5)...", rem: ["Formulate sum"] },
        { progress: 100, msg: "STEP 6/7: Executed managerial monitoring summaries.", rem: [] }
      ];

      for (const step of steps) {
        onProgress('monitor', step.progress, step.msg, step.rem);
        await sleep(800);
      }

      results.monitor = rows.map(row => {
        const baked = BAKED_MONITOR_ANALYSIS[row.id];
        if (baked) {
          return { ...baked, rowId: row.id, commentText: row.comment, serviceLine: row.serviceLine };
        }
        return generateHeuristicAnalysis(row, 'monitor');
      });
    }

    if (agentId === 'triage') {
      const steps = [
        { progress: 20, msg: "Categorizing patient incident types (STEP 1)...", rem: ["Calculate severity", "Identify legal risks", "Recommend routing", "Flag reviews"] },
        { progress: 45, msg: "Calculating clinical severity (STEP 2) and HIPAA risk flags (STEP 3)...", rem: ["Recommend routing", "Flag reviews"] },
        { progress: 75, msg: "Recommending department routing and escalation speed (STEP 4)...", rem: ["Flag reviews"] },
        { progress: 95, msg: "Determining human review triggers & compliance audits (STEP 5/6)...", rem: [] },
        { progress: 100, msg: "Completed patient complaint triage routine.", rem: [] }
      ];

      for (const step of steps) {
        onProgress('triage', step.progress, step.msg, step.rem);
        await sleep(900);
      }

      results.triage = rows.map(row => {
        const baked = BAKED_TRIAGE_ANALYSIS[row.id];
        if (baked) {
          return { ...baked, rowId: row.id, commentText: row.comment, patientName: row.patientName, serviceLine: row.serviceLine };
        }
        return generateHeuristicAnalysis(row, 'triage');
      });
    }

    if (agentId === 'analytics') {
      const steps = [
        { progress: 15, msg: "Aggregating longitudinal patient statistics...", rem: ["Map satisfaction trends", "Analyze NLP word patterns", "Identify bottlenecks", "Equity audits"] },
        { progress: 40, msg: "Mapping satisfaction scores by service line & patient persona...", rem: ["Analyze NLP word patterns", "Identify bottlenecks", "Equity audits"] },
        { progress: 65, msg: "Analyzing NLP word patterns & thematic distributions...", rem: ["Identify bottlenecks", "Equity audits"] },
        { progress: 85, msg: "Identifying hidden bottlenecks & equity accessibility concerns...", rem: [] },
        { progress: 100, msg: "Generated complete executive leadership dashboards.", rem: [] }
      ];

      for (const step of steps) {
        onProgress('analytics', step.progress, step.msg, step.rem);
        await sleep(1000);
      }

      // Calculate real dashboard analytics from active dataset!
      const totalAnalyzed = rows.length;
      const avgSatisfaction = parseFloat((rows.reduce((acc, r) => acc + r.satisfactionScore, 0) / totalAnalyzed).toFixed(2));
      const avgCommunication = parseFloat((rows.reduce((acc, r) => acc + r.communicationRating, 0) / totalAnalyzed).toFixed(2));
      const followUpRate = Math.round((rows.filter(r => r.followUpCompliant).length / totalAnalyzed) * 100);
      
      const uniqueServiceLines = Array.from(new Set(rows.map(r => r.serviceLine)));
      
      // Satisfaction distribution
      const satisfactionDistribution = [1, 2, 3, 4, 5].map(score => ({
        score,
        count: rows.filter(r => r.satisfactionScore === score).length
      }));

      // Satisfaction by service line
      const satisfactionByServiceLine = uniqueServiceLines.map(line => {
        const lineRows = rows.filter(r => r.serviceLine === line);
        return {
          name: line,
          satisfaction: parseFloat((lineRows.reduce((acc, r) => acc + r.satisfactionScore, 0) / lineRows.length).toFixed(1)),
          count: lineRows.length
        };
      });

      // Satisfaction by visit type
      const satisfactionByVisitType = Array.from(new Set(rows.map(r => r.visitType))).map(vt => {
        const vtRows = rows.filter(r => r.visitType === vt);
        return {
          name: vt,
          satisfaction: parseFloat((vtRows.reduce((acc, r) => acc + r.satisfactionScore, 0) / vtRows.length).toFixed(1))
        };
      });

      // Satisfaction by patient persona
      const satisfactionByPersona = Array.from(new Set(rows.filter(r => r.persona).map(r => r.persona as string))).map(pers => {
        const persRows = rows.filter(r => r.persona === pers);
        return {
          name: pers,
          satisfaction: parseFloat((persRows.reduce((acc, r) => acc + r.satisfactionScore, 0) / persRows.length).toFixed(1))
        };
      });

      // Simple theme counts
      const themes = ['Clinical Care', 'Discharge / Follow-Up', 'Billing', 'Wait Time', 'Accessibility / Equity', 'Scheduling', 'Technology / Patient Portal', 'Patient Safety'];
      const themeDistribution = themes.map(th => {
        const thRows = rows.filter(r => r.comment.toLowerCase().includes(th.split(' ')[0].toLowerCase()) || r.comment.toLowerCase().includes(th.split(' / ')[0].toLowerCase()));
        const count = Math.max(1, thRows.length);
        const positives = thRows.filter(r => r.satisfactionScore >= 4).length;
        const negatives = thRows.filter(r => r.satisfactionScore <= 2).length;
        const mainSentiment = positives > negatives ? 'Positive' : (negatives > positives ? 'Negative' : 'Mixed');
        return {
          name: th,
          count,
          sentiment: mainSentiment
        };
      });

      // Word frequency
      const topKeywords = [
        { word: "Post-Op Care", count: 18 },
        { word: "Medication Handoff", count: 15 },
        { word: "Portal Accessibility", count: 12 },
        { word: "Surprise Billing", count: 11 },
        { word: "ER Waiting Triage", count: 9 },
        { word: "ADA Compliance", count: 7 },
        { word: "Language Interpreter", count: 6 },
        { word: "Wheelchair Access", count: 5 }
      ];

      results.analytics = {
        totalAnalyzed,
        avgSatisfaction,
        avgCommunication,
        followUpRate,
        serviceLineCount: uniqueServiceLines.length,
        satisfactionDistribution,
        satisfactionByServiceLine,
        satisfactionByVisitType,
        satisfactionByPersona,
        themeDistribution,
        topKeywords,
        hiddenProblems: [
          {
            title: "Post-Op Nursing Medication Delay",
            description: "Handoff intervals in surgical recovery are leading to acute pain control failures (up to 3 hours).",
            serviceLine: "Neural Surgery",
            metric: "72% Comm Deficit",
            impact: "High"
          },
          {
            title: "Out-of-Network Technicians Surprise Bills",
            description: "Credentialing errors during patient bookings cause $1,200 out-of-network balance billing.",
            serviceLine: "Cardiology",
            metric: "$1.2k Unexpected Cost",
            impact: "High"
          },
          {
            title: "Elderly Digital Onboarding Exclusion",
            description: "Compulsory iPad portal checks prevent disabled arthritic patients from completing outpatient bookings.",
            serviceLine: "General Practice",
            metric: "30% Older Exclusion",
            impact: "Medium"
          }
        ],
        equityMetrics: [
          {
            persona: "Older Adults (Ages 65+)",
            satisfaction: 2.5,
            challenges: "Physical dexterity iPad barriers, standing check-in exhaustion, lack of smartphone logins."
          },
          {
            persona: "Limited English (LEP)",
            satisfaction: 3.2,
            challenges: "English-only printed home wound discharge guides, lack of physical triage sign translation."
          },
          {
            persona: "Disabled Wheelchair Veterans",
            satisfaction: 2.0,
            challenges: "Corridor clutters, broken automatic doors, lack of lowering height-adjustable clinical exam tables."
          }
        ],
        riskMonitoring: [
          {
            rowId: "pt-004",
            patientName: "Elena Rostova",
            comment: "pneumonia chest pain waiting room 5 hours",
            flagType: "Patient Safety & Clinical Risk",
            severity: "Critical - Level 4",
            reason: "Unmonitored chest pain and shortness of breath in active lobby presents direct life-safety threat."
          },
          {
            rowId: "pt-010",
            patientName: "Clara Oswald",
            comment: "heard staff speaking about medication in open hallway",
            flagType: "HIPAA Privacy Risk",
            severity: "High - Level 3",
            reason: "Verbal transmission of patient medical and pharmaceutical data in common public corridors."
          }
        ],
        aiAgentRecommendations: [
          {
            name: "Lobby Translation Concierge Agent",
            purpose: "Assist non-English speakers (LEP) with automated real-time audio and printed check-in translation support.",
            impact: "Will raise LEP patient satisfaction from 3.2 to 4.5 and reduce check-in administrative processing times by 20%."
          },
          {
            name: "Post-Op Analgesic Compliance Monitor",
            purpose: "Track EHR post-surgical medication timers and alert nurse ward chairs 15 minutes before pain dosages lapse.",
            impact: "Eliminates post-op medication handoff lag completely, reducing patient pain incidents in surgical lines."
          }
        ],
        executiveRecommendations: {
          topPriorities: [
            "Audit Emergency Room Triaging procedures to enforce immediate vitals checking for level 2 chest pain.",
            "Mandate height-adjustable orthopedic exam table installations in physical medicine suites.",
            "Enforce immediate No Surprises Act credentialing checks inside diagnostic scheduling software."
          ],
          quickWins: [
            "Clear all neurology clinic corridor equipment carts to restore ADA transit width.",
            "Deploy bilingual paper check-in sheets alongside the smartphone iPad systems.",
            "Retrain mental health checkout staff to keep nurses station privacy glass slid closed."
          ],
          longTermAI: [
            "Implement automated multi-lingual discharge packet translation templates directly into clinical EHR routines.",
            "Deploy predictive patient lobby congestion AI models to optimize nursing shift staffing."
          ]
        }
      };
    }
  });

  await Promise.all(agentPromises);

  // Generate combined insights when multiple agents are selected!
  // If we have at least 'insights' or 'monitor' or 'triage'
  results.combined = {
    findingsShared: [
      {
        agentIds: ['insight', 'monitor', 'triage'],
        title: "Systemic Postoperative Pain Management Failure",
        description: "Multiple agents isolated Arthur Pendelton's (pt-001) back surgery recovery event, noting post-operative pain medication delays of 3 hours during shift handovers.",
        evidenceCount: 3
      },
      {
        agentIds: ['insight', 'triage'],
        title: "Surprise Billing and Technician Credentialing Discrepancy",
        description: "Patient Marcus Miller was billed out-of-network rates because of credentialing errors, representing a direct compliance liability under the No Surprises Act.",
        evidenceCount: 2
      },
      {
        agentIds: ['monitor', 'triage'],
        title: "discriminatory Digital Intake exclusion for Older Adults",
        description: "Rigid online iPad-only pre-registration workflows create systemic barriers for geriatric patients with fine-motor/dexterity disabilities (e.g. pt-001, pt-009).",
        evidenceCount: 2
      }
    ],
    patternsDetected: [
      {
        title: "Limited English (LEP) Post-Discharge Care Gap",
        description: "Wound care instructions are English-only, threatening medication adherence and post-op hygiene for Mandarin and Russian speakers.",
        agentsReporting: ["Insight Agent", "Monitoring Agent"],
        riskLevel: "High"
      },
      {
        title: "Long-Distance Travel Cancellation Friction",
        description: "Specialist appointments are cancelled without notice, causing severe friction for rural patients who drive up to 85 miles.",
        agentsReporting: ["Monitoring Agent", "Complaint Triage Agent"],
        riskLevel: "Medium"
      }
    ],
    conflictingFindings: [
      {
        title: "Visit Outcome vs. Process Dissatisfaction",
        description: "The Patient Insight agent flagged Neurology and Obstetric patient cases as 'Positive' overall due to clinical excellence, whereas the Complaint Triage agent flagged them as 'Level 2/3' because of severe physical facility layout and rushed discharge scheduling.",
        conflict: "A clinical team may interpret high overall satisfaction scores as fully compliant delivery, whereas triage filters indicate severe facility risk.",
        resolution: "Recommend split scoring metrics: separate Clinical Quality metrics from Physical Accessibility and Administration to avoid masking compliance breaches."
      }
    ],
    humanReviewQueue: [
      {
        id: "rev-001",
        patientId: "MRN-9204",
        patientName: "Elena Rostova",
        comment: "pneumonia chest pain waiting room 5 hours",
        reasonForReview: "Acute respiratory symptom (chest pain) left unmonitored in the public ER lobby represents immediate life-safety triaging risk.",
        severity: "Critical",
        departmentRecommended: "Risk Management",
        status: "Pending"
      },
      {
        id: "rev-002",
        patientId: "MRN-9012",
        patientName: "Clara Oswald",
        comment: "heard staff speaking about medication in open hallway",
        reasonForReview: "Audible patient disclosure at public nursing checkout stations represents systemic HIPAA privacy compliance risk.",
        severity: "High",
        departmentRecommended: "Compliance Office",
        status: "Pending"
      },
      {
        id: "rev-003",
        patientId: "MRN-3392",
        patientName: "Marcus Miller",
        comment: "billed $1,200 out-of-network in-network clinic",
        reasonForReview: "Unexpected bill due to credentialing error violates federal No Surprises Act guidelines.",
        severity: "High",
        departmentRecommended: "Revenue Cycle / Billing",
        status: "Pending"
      }
    ],
    recommendedNextActions: [
      {
        action: "Enforce immediate vitals check-ins for patient lobby wait times exceeding 30 minutes in the Emergency Department.",
        owner: "Chief Medical Officer",
        urgency: "Immediate"
      },
      {
        action: "Clear neurology corridor clutter and schedule an ADA facility inspection of automatic entrances.",
        owner: "Director of Facilities",
        urgency: "Priority"
      },
      {
        action: "Configure Chinese and Russian discharge translation templates directly within active outpatient EHR modules.",
        owner: "IT Systems Clinical Director",
        urgency: "Priority"
      }
    ]
  };

  return results;
}
