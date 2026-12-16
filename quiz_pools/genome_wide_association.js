window.QUIZ_EXTRA = [
 {
  "section": 1,
  "d": 1,
  "t": "mc",
  "q": "What is a genome-wide association study (GWAS)?",
  "o": [
   "A scan testing many variants across the genome for association with a trait or disease",
   "A sequencing study of one candidate gene only",
   "A pedigree linkage study of one family",
   "A transcriptome study measuring RNA levels"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 1,
  "t": "mc",
  "q": "What does a genotyping array directly measure at each assayed SNP?",
  "o": [
   "The full DNA sequence of every base pair",
   "The genotype (which alleles are present) at pre-selected tag SNPs",
   "Protein abundance in blood",
   "Gene expression in each tissue"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 1,
  "t": "mc",
  "q": "Why are genotyping arrays built around tag SNPs?",
  "o": [
   "Tag SNPs are the only SNPs that can be measured chemically",
   "Tag SNPs always cause the trait themselves",
   "Tag SNPs are in linkage disequilibrium with many untyped neighbouring variants, so they proxy them",
   "Arrays cannot measure common variants"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 1,
  "t": "mc",
  "q": "What is genotype imputation in a GWAS?",
  "o": [
   "Deleting samples with missing genotypes",
   "Sequencing every participant base by base",
   "Copying genotypes from the single nearest study",
   "Inferring untyped genotypes from typed tag SNPs plus haplotypes in a reference panel"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 1,
  "t": "mc",
  "q": "What does a reference panel such as 1000 Genomes or TOPMed provide for imputation?",
  "o": [
   "Haplotypes with known alleles at typed and untyped variants, showing how alleles travel together",
   "Phenotype measurements for new participants",
   "The causal gene for every trait",
   "Random genotypes to fill missing data"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 1,
  "t": "sa",
  "q": "A SNP has 704 risk alleles among 4400 alleles. Give the risk-allele frequency to three decimal places.",
  "a": 0.16
 },
 {
  "section": 1,
  "d": 1,
  "t": "sa",
  "q": "Minor allele frequency q = 0.30 in 10000 people under Hardy-Weinberg proportions. How many heterozygotes are expected?",
  "a": 4200
 },
 {
  "section": 1,
  "d": 1,
  "t": "sa",
  "q": "How many alleles are carried by 25000 diploid participants at one autosomal SNP?",
  "a": 50000
 },
 {
  "section": 1,
  "d": 1,
  "t": "ms",
  "q": "Which are standard GWAS quality-control steps?",
  "o": [
   "Check genotype call rates",
   "Check Hardy-Weinberg proportions in controls",
   "Check for related or duplicate samples",
   "Use only cases for Hardy-Weinberg checks",
   "Ignore ancestry in association tests",
   "Never filter failed genotypes"
  ],
  "a": [
   0,
   1,
   2
  ]
 },
 {
  "section": 1,
  "d": 1,
  "t": "ms",
  "q": "Which statements about genotyping arrays are correct?",
  "o": [
   "They assay pre-selected tag SNPs",
   "They sequence every base pair",
   "They are cheaper per sample than sequencing whole genomes",
   "They directly measure all rare variants",
   "Typed SNPs can be imputed to many more variants",
   "They measure protein levels"
  ],
  "a": [
   0,
   2,
   4
  ]
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "In a case-control GWAS, why are cases oversampled relative to the population?",
  "o": [
   "Because cases are genetically identical to controls",
   "To gain statistical power efficiently, especially for uncommon diseases",
   "To avoid needing any controls",
   "Because allele frequencies only matter in cases"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "How does a quantitative-trait GWAS differ from a case-control GWAS?",
  "o": [
   "It only studies twins",
   "It never tests individual SNPs",
   "It regresses a continuous trait measured in all participants on genotype dosage",
   "It replaces genotype with pedigree"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "What does a genotype call rate measure?",
  "o": [
   "The proportion of cases in the study",
   "The mutation rate per generation",
   "How many SNPs are causal",
   "The proportion of genotypes successfully called; low call rate flags poor samples or assays"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "Why is Hardy-Weinberg equilibrium usually checked in controls?",
  "o": [
   "Large deviation in controls flags genotyping error or relatedness, without disease selection distorting genotype proportions",
   "Because cases never follow Hardy-Weinberg proportions",
   "Because controls have no DNA",
   "To estimate the trait prevalence"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "Population stratification confounds a GWAS when:",
  "o": [
   "all participants share one ancestry",
   "ancestry groups differ in allele frequency and also in trait or environment rates",
   "genotypes are measured without error",
   "cases and controls are matched on ancestry"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "Why are close relatives and duplicate samples removed or modelled in GWAS quality control?",
  "o": [
   "Relatives always have identical phenotypes",
   "Duplicates double the number of SNPs",
   "Relatedness inflates test statistics and can create false associations",
   "Related samples cannot be genotyped"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 2,
  "t": "mc",
  "q": "A common reason to filter very rare variants in an array GWAS is:",
  "o": [
   "rare variants are never real",
   "rare variants cannot be imputed under any circumstances",
   "arrays only contain rare variants",
   "single-variant tests have little power and higher genotyping error at very low minor allele frequency"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 2,
  "t": "sa",
  "q": "Imputation info is r^2 = 0.80 for a variant typed in 40000 participants. What is the effective sample size?",
  "a": 32000
 },
 {
  "section": 1,
  "d": 2,
  "t": "sa",
  "q": "Call rate is 98.0% across 20000 samples. How many missing calls are expected at a typical SNP?",
  "a": 400
 },
 {
  "section": 1,
  "d": 2,
  "t": "ms",
  "q": "Which features describe a quantitative-trait GWAS?",
  "o": [
   "Only cases are recruited",
   "A continuous trait is measured in participants",
   "No phenotype is needed",
   "Genotype dosage is the predictor",
   "Variants are tested one family at a time",
   "The effect is change in trait units per allele"
  ],
  "a": [
   1,
   3,
   5
  ]
 },
 {
  "section": 1,
  "d": 3,
  "t": "mc",
  "q": "What is a batch effect in genotyping?",
  "o": [
   "Systematic genotype calling differences between plates or labs that correlate with case-control status",
   "A true biological effect of batch on the trait",
   "The effect of sample size on allele frequency",
   "Extra chromosomes in some cells"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 3,
  "t": "mc",
  "q": "UK Biobank-scale GWAS resources are distinctive mainly because they combine:",
  "o": [
   "one family pedigree with many meioses",
   "genotypes with deep phenotype data in roughly half a million participants",
   "only RNA sequencing in tumours",
   "no phenotype data at all"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 3,
  "t": "mc",
  "q": "Compared with a genotyping array, whole-genome sequencing directly adds:",
  "o": [
   "nothing; arrays sequence every base",
   "only protein measurements",
   "genotypes at rare and structural variants not represented on the array, at higher cost per sample",
   "guaranteed causal identification"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 3,
  "t": "mc",
  "q": "Alleles carried together on the same chromosome copy and inherited together form a:",
  "o": [
   "genotype at one SNP",
   "phenotype",
   "candidate gene",
   "haplotype"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 3,
  "t": "mc",
  "q": "In a GWAS sample a SNP has 1200 risk alleles among 4000 genotyped alleles. What is the risk-allele frequency?",
  "o": [
   "0.300",
   "0.150",
   "0.480",
   "0.660"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 3,
  "t": "mc",
  "q": "In a GWAS sample a SNP has 750 risk alleles among 3000 genotyped alleles. What is the risk-allele frequency?",
  "o": [
   "0.125",
   "0.250",
   "0.400",
   "0.550"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 3,
  "t": "sa",
  "q": "An array types 650000 SNPs and imputation reports 7800000 variants. How many variants are reported per typed SNP, to one decimal place?",
  "a": 12
 },
 {
  "section": 1,
  "d": 3,
  "t": "sa",
  "q": "MAF = 0.20 in 5000 people. How many minor-allele homozygotes are expected under Hardy-Weinberg proportions?",
  "a": 200
 },
 {
  "section": 1,
  "d": 3,
  "t": "sa",
  "q": "A QC filter keeps 92% of 500000 SNPs. How many SNPs remain?",
  "a": 460000
 },
 {
  "section": 1,
  "d": 3,
  "t": "ms",
  "q": "Which problems can population stratification cause?",
  "o": [
   "It makes genotyping errors vanish",
   "It guarantees larger true effects",
   "Allele frequencies differ between ancestry groups",
   "Trait rates or environments differ between groups",
   "It removes the need for controls",
   "Snp associations can appear without any causal effect"
  ],
  "a": [
   2,
   3,
   5
  ]
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "In a GWAS sample a SNP has 2600 risk alleles among 8000 genotyped alleles. What is the risk-allele frequency?",
  "o": [
   "0.163",
   "0.520",
   "0.325",
   "0.715"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "In a GWAS sample a SNP has 180 risk alleles among 2000 genotyped alleles. What is the risk-allele frequency?",
  "o": [
   "0.045",
   "0.144",
   "0.198",
   "0.090"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "In a GWAS sample a SNP has 495 risk alleles among 3300 genotyped alleles. What is the risk-allele frequency?",
  "o": [
   "0.150",
   "0.075",
   "0.240",
   "0.330"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "In a GWAS sample a SNP has 704 risk alleles among 4400 genotyped alleles. What is the risk-allele frequency?",
  "o": [
   "0.080",
   "0.160",
   "0.256",
   "0.352"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "Minor allele frequency is 0.25 and Hardy-Weinberg proportions hold in 40000 people. How many heterozygotes are expected (to the nearest whole person)?",
  "o": [
   "7500",
   "22500",
   "15000",
   "30000"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "Minor allele frequency is 0.1 and Hardy-Weinberg proportions hold in 20000 people. How many heterozygotes are expected (to the nearest whole person)?",
  "o": [
   "1800",
   "5400",
   "7200",
   "3600"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 4,
  "t": "mc",
  "q": "Minor allele frequency is 0.4 and Hardy-Weinberg proportions hold in 10000 people. How many heterozygotes are expected (to the nearest whole person)?",
  "o": [
   "4800",
   "2400",
   "7200",
   "9600"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 4,
  "t": "sa",
  "q": "Inferring untyped genotypes from a reference panel is called what?",
  "a": [
   "imputation"
  ]
 },
 {
  "section": 1,
  "d": 4,
  "t": "sa",
  "q": "Alleles inherited together on one chromosome copy form a what?",
  "a": [
   "haplotype"
  ]
 },
 {
  "section": 1,
  "d": 4,
  "t": "ms",
  "q": "Which roles does a reference haplotype panel play?",
  "o": [
   "Shows which alleles are inherited together",
   "Supplies phenotypes for participants",
   "Proves which SNP is causal",
   "Lets untyped variants be imputed from tag SNPs",
   "Improves coverage beyond directly typed SNPs",
   "Types DNA without samples"
  ],
  "a": [
   0,
   3,
   4
  ]
 },
 {
  "section": 1,
  "d": 5,
  "t": "mc",
  "q": "Minor allele frequency is 0.05 and Hardy-Weinberg proportions hold in 60000 people. How many heterozygotes are expected (to the nearest whole person)?",
  "o": [
   "2850",
   "5700",
   "8550",
   "11400"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 5,
  "t": "mc",
  "q": "A variant is imputed with info r^2 = 0.92 in 50000 participants. What is the effective sample size, N x r^2?",
  "o": [
   "36800",
   "57500",
   "46000",
   "50000"
  ],
  "a": 2
 },
 {
  "section": 1,
  "d": 5,
  "t": "mc",
  "q": "A variant is imputed with info r^2 = 0.75 in 20000 participants. What is the effective sample size, N x r^2?",
  "o": [
   "12000",
   "18750",
   "20000",
   "15000"
  ],
  "a": 3
 },
 {
  "section": 1,
  "d": 5,
  "t": "mc",
  "q": "Genotype call rate is 98.7% in 10000 samples. How many samples have a missing call at a typical SNP?",
  "o": [
   "130",
   "260",
   "520",
   "1117"
  ],
  "a": 0
 },
 {
  "section": 1,
  "d": 5,
  "t": "mc",
  "q": "Genotype call rate is 96.0% in 5000 samples. How many samples have a missing call at a typical SNP?",
  "o": [
   "400",
   "200",
   "800",
   "680"
  ],
  "a": 1
 },
 {
  "section": 1,
  "d": 5,
  "t": "sa",
  "q": "A directly typed SNP that proxies untyped neighbours through LD is a what?",
  "a": [
   "tag snp",
   "tagSNP",
   "tagging snp"
  ]
 },
 {
  "section": 1,
  "d": 5,
  "t": "sa",
  "q": "Confounding when ancestry correlates with both allele frequency and trait is called population what?",
  "a": [
   "stratification"
  ]
 },
 {
  "section": 1,
  "d": 5,
  "t": "sa",
  "q": "Name the microarray platform that directly measures genotypes at pre-selected SNPs.",
  "a": [
   "genotyping array",
   "snp array",
   "genotyping chip"
  ]
 },
 {
  "section": 1,
  "d": 5,
  "t": "ms",
  "q": "Which are valid reasons to exclude a sample in GWAS QC?",
  "o": [
   "Sample carries the risk allele",
   "Very low genotype call rate",
   "Sample is a duplicate of another",
   "Sample is a case with a rare disease",
   "Sample has complete genotypes",
   "Sample is a close relative when relatedness is not modelled"
  ],
  "a": [
   1,
   2,
   5
  ]
 },
 {
  "section": 1,
  "d": 5,
  "t": "ms",
  "q": "Which statements distinguish arrays from sequencing?",
  "o": [
   "Arrays directly assay chosen common variants",
   "Sequencing can find rare variants absent from arrays",
   "Arrays read every base directly",
   "Sequencing needs no quality control",
   "Imputation extends array data using LD and reference haplotypes",
   "Arrays measure RNA expression"
  ],
  "a": [
   0,
   1,
   4
  ]
 },
 {
  "section": 2,
  "d": 1,
  "t": "mc",
  "q": "In an additive (per-allele) GWAS model, genotype dosage counts what?",
  "o": [
   "Whether the participant is a case only",
   "Copies of a chromosome in tumour cells",
   "Copies of the effect allele: 0, 1 or 2, each adding the same log-odds effect",
   "The number of phenotypes measured"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 1,
  "t": "mc",
  "q": "Under a dominant model for a risk allele, who carries the elevated risk?",
  "o": [
   "Only risk homozygotes",
   "Only heterozygotes",
   "Nobody until age 50",
   "Heterozygotes and risk-allele homozygotes alike (1 or 2 copies)"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 1,
  "t": "mc",
  "q": "Under a recessive model for a risk allele, who carries the elevated risk?",
  "o": [
   "Only risk-allele homozygotes (2 copies)",
   "Anyone with 1 or 2 copies",
   "Only heterozygotes",
   "Cases with any genotype"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 1,
  "t": "mc",
  "q": "In logistic regression for case-control GWAS, the per-allele coefficient beta equals:",
  "o": [
   "the allele frequency",
   "log odds ratio per additional effect allele",
   "the trait mean difference in cm",
   "the p-value"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 1,
  "t": "mc",
  "q": "An odds ratio of 0.70 for an allele means the allele is:",
  "o": [
   "causal with certainty",
   "associated with 70% prevalence",
   "protective: each copy multiplies disease odds by 0.70",
   "uninformative"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 1,
  "t": "mc",
  "q": "An odds ratio of 1.0 means:",
  "o": [
   "the variant causes disease",
   "the variant is protective",
   "prevalence is 100%",
   "case and control allele odds are equal, i.e. no association in this sample estimate"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 1,
  "t": "sa",
  "q": "Allele counts cases risk 600 ref 1400; controls risk 400 ref 1600. Give the allelic odds ratio to two decimal places.",
  "a": 1.71
 },
 {
  "section": 2,
  "d": 1,
  "t": "sa",
  "q": "Allele counts cases risk 450 ref 550; controls risk 300 ref 700. Give the allelic odds ratio to two decimal places.",
  "a": 1.91
 },
 {
  "section": 2,
  "d": 1,
  "t": "ms",
  "q": "Which statements about additive-model odds ratios are correct?",
  "o": [
   "Two copies give OR plus one",
   "Beta equals the allele frequency",
   "Each extra effect allele multiplies odds by the same OR",
   "OR is tested only in cases",
   "Two copies versus none give OR squared",
   "Beta equals log(OR) per allele"
  ],
  "a": [
   2,
   4,
   5
  ]
 },
 {
  "section": 2,
  "d": 1,
  "t": "ms",
  "q": "Which interpretations of an odds ratio are correct?",
  "o": [
   "OR above 1 means higher odds in carriers",
   "OR below 1 means a protective association",
   "OR of 1 means equal odds",
   "OR 2 proves causation",
   "OR is a risk difference in percent",
   "OR below 1 means no data"
  ],
  "a": [
   0,
   1,
   2
  ]
 },
 {
  "section": 2,
  "d": 2,
  "t": "mc",
  "q": "For a quantitative trait, a linear regression beta of 0.8 means:",
  "o": [
   "each extra effect allele is associated with +0.8 trait units on average",
   "odds are multiplied by 0.8",
   "variance is 0.8",
   "p-value equals 0.8"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 2,
  "t": "mc",
  "q": "Why adjust GWAS logistic regression for ancestry covariates (principal components)?",
  "o": [
   "To increase genotyping error",
   "To reduce confounding from population stratification",
   "To remove all cases",
   "To replace the genotype"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 2,
  "t": "mc",
  "q": "In an allelic 2x2 table, the standard error of log(OR) is sqrt(1/a + 1/b + 1/c + 1/d), showing precision improves when:",
  "o": [
   "only allele a is large",
   "counts are small",
   "all four allele counts are large",
   "controls are removed"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 2,
  "t": "mc",
  "q": "A 95% confidence interval for an OR that excludes 1.0 indicates:",
  "o": [
   "the effect is clinically proven",
   "the true OR is exactly 1",
   "genotyping failed",
   "the association is statistically significant at about the 5% level"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 2,
  "t": "mc",
  "q": "If OR per allele is 1.5 under an additive model, genotype odds for 2 copies versus 0 copies are:",
  "o": [
   "1.5 x 1.5 = 2.25",
   "1.5 + 1.5 = 3.0",
   "1.5 unchanged",
   "0.67"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 2,
  "t": "mc",
  "q": "The allelic chi-square test treats each chromosome as an observation, so its key assumption is:",
  "o": [
   "cases and controls are identical twins",
   "alleles within a person are independent (approximately, under Hardy-Weinberg proportions)",
   "genotypes are continuous",
   "phenotypes are binary by definition"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 2,
  "t": "sa",
  "q": "Allele counts cases risk 880 ref 1120; controls risk 640 ref 1360. Give the allelic odds ratio to two decimal places.",
  "a": 1.67
 },
 {
  "section": 2,
  "d": 2,
  "t": "sa",
  "q": "Allele counts cases risk 200 ref 800; controls risk 250 ref 750. Give the allelic odds ratio to two decimal places.",
  "a": 0.75
 },
 {
  "section": 2,
  "d": 2,
  "t": "sa",
  "q": "A GWAS reports OR = 1.8 per allele. Give log(OR) (natural log) to two decimal places, the logistic-regression beta.",
  "a": 0.59
 },
 {
  "section": 2,
  "d": 2,
  "t": "ms",
  "q": "Which are true of logistic-regression GWAS analysis?",
  "o": [
   "Genotype dosage can be a predictor",
   "Phenotype must be continuous",
   "Ancestry covariates can be included",
   "Beta is measured in cm",
   "Beta is log odds ratio per allele",
   "Cases alone are sufficient"
  ],
  "a": [
   0,
   2,
   4
  ]
 },
 {
  "section": 2,
  "d": 3,
  "t": "mc",
  "q": "Allele counts are cases risk 600 / ref 1400 and controls risk 400 / ref 1600. What is the allelic odds ratio OR = (a x d)/(b x c), to two decimal places?",
  "o": [
   "1.11",
   "2.49",
   "1.71",
   "0.58"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 3,
  "t": "mc",
  "q": "Allele counts are cases risk 300 / ref 700 and controls risk 200 / ref 800. What is the allelic odds ratio OR = (a x d)/(b x c), to two decimal places?",
  "o": [
   "1.11",
   "2.49",
   "0.58",
   "1.71"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 3,
  "t": "mc",
  "q": "Allele counts are cases risk 900 / ref 1100 and controls risk 700 / ref 1300. What is the allelic odds ratio OR = (a x d)/(b x c), to two decimal places?",
  "o": [
   "1.52",
   "0.99",
   "2.20",
   "0.66"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 3,
  "t": "mc",
  "q": "Allele counts are cases risk 240 / ref 760 and controls risk 180 / ref 820. What is the allelic odds ratio OR = (a x d)/(b x c), to two decimal places?",
  "o": [
   "0.94",
   "1.44",
   "2.09",
   "0.70"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 3,
  "t": "mc",
  "q": "Allele counts are cases risk 1250 / ref 2750 and controls risk 1000 / ref 3000. What is the allelic odds ratio OR = (a x d)/(b x c), to two decimal places?",
  "o": [
   "0.89",
   "1.98",
   "1.36",
   "0.73"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 3,
  "t": "mc",
  "q": "Allele counts are cases risk 180 / ref 820 and controls risk 200 / ref 800. What is the allelic odds ratio OR = (a x d)/(b x c), to two decimal places?",
  "o": [
   "0.57",
   "1.27",
   "1.14",
   "0.88"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 3,
  "t": "sa",
  "q": "A GWAS reports OR = 0.65 per allele. Give log(OR) (natural log) to two decimal places, the logistic-regression beta.",
  "a": -0.43
 },
 {
  "section": 2,
  "d": 3,
  "t": "sa",
  "q": "Allele counts cases 600/1400 and controls 400/1600 (risk/ref). Give the standard error of log(OR) to three decimal places.",
  "a": 0.074
 },
 {
  "section": 2,
  "d": 3,
  "t": "ms",
  "q": "Which quantities come from an allelic 2x2 table?",
  "o": [
   "Mean trait difference",
   "Odds ratio",
   "Haplotype frequencies",
   "Standard error of log(OR) from the four counts",
   "Genotype call rate",
   "Wald z = log(OR)/SE"
  ],
  "a": [
   1,
   3,
   5
  ]
 },
 {
  "section": 2,
  "d": 3,
  "t": "ms",
  "q": "Which statements about quantitative-trait regression are correct?",
  "o": [
   "Beta is log odds ratio",
   "Only cases can be analysed",
   "Beta is trait change per effect allele",
   "Homozygote difference versus non-carriers is 2 x beta",
   "Beta units are always cm",
   "A t or z statistic tests beta = 0"
  ],
  "a": [
   2,
   3,
   5
  ]
 },
 {
  "section": 2,
  "d": 4,
  "t": "mc",
  "q": "Carrier counts are cases 800 carriers / 1200 non-carriers and controls 500 carriers / 1500 non-carriers. What is the dominant-model odds ratio?",
  "o": [
   "2.00",
   "1.40",
   "2.80",
   "0.50"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 4,
  "t": "mc",
  "q": "Carrier counts are cases 350 carriers / 650 non-carriers and controls 300 carriers / 700 non-carriers. What is the dominant-model odds ratio?",
  "o": [
   "0.88",
   "1.26",
   "1.76",
   "0.80"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 4,
  "t": "mc",
  "q": "Carrier counts are cases 620 carriers / 380 non-carriers and controls 480 carriers / 520 non-carriers. What is the dominant-model odds ratio?",
  "o": [
   "1.24",
   "2.47",
   "1.77",
   "0.57"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 4,
  "t": "mc",
  "q": "For allele counts cases 600/1400 and controls 400/1600 (risk/ref), log(OR) is about what (natural log)?",
  "o": [
   "0.32",
   "0.81",
   "1.00",
   "0.54"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 4,
  "t": "mc",
  "q": "For allele counts cases 900/1100 and controls 700/1300 (risk/ref), log(OR) is about what (natural log)?",
  "o": [
   "0.42",
   "0.25",
   "0.63",
   "1.00"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 4,
  "t": "mc",
  "q": "For allele counts cases 300/700 and controls 200/800 (risk/ref), log(OR) is about what (natural log)?",
  "o": [
   "0.32",
   "0.54",
   "0.81",
   "1.00"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 4,
  "t": "sa",
  "q": "Allele counts cases 300/700 and controls 200/800 (risk/ref). Give the standard error of log(OR) to three decimal places.",
  "a": 0.105
 },
 {
  "section": 2,
  "d": 4,
  "t": "sa",
  "q": "Allele counts cases 600/1400 and controls 400/1600 (risk/ref). Give the lower 95% confidence limit for OR, to two decimal places.",
  "a": 1.48
 },
 {
  "section": 2,
  "d": 4,
  "t": "sa",
  "q": "In a quantitative-trait GWAS an allele raises mean height by 0.8 cm per copy. What is the expected mean difference between homozygotes (2 copies) and non-carriers (0 copies), in cm?",
  "a": 1.6
 },
 {
  "section": 2,
  "d": 4,
  "t": "ms",
  "q": "Which improve precision of a GWAS effect estimate?",
  "o": [
   "Larger sample size",
   "Fewer controls only",
   "Smaller counts in one cell",
   "More minor alleles observed",
   "Genotypes with high call rate and imputation quality",
   "Ignoring failed genotypes"
  ],
  "a": [
   0,
   3,
   4
  ]
 },
 {
  "section": 2,
  "d": 5,
  "t": "mc",
  "q": "Allele counts cases risk 600 ref 1400; controls risk 400 ref 1600. The standard error of log(OR), sqrt(sum 1/count), is about:",
  "o": [
   "0.041",
   "0.119",
   "0.074",
   "0.178"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 5,
  "t": "mc",
  "q": "Allele counts cases risk 300 ref 700; controls risk 200 ref 800. The standard error of log(OR), sqrt(sum 1/count), is about:",
  "o": [
   "0.058",
   "0.168",
   "0.252",
   "0.105"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 5,
  "t": "mc",
  "q": "Allele counts cases risk 1250 ref 2750; controls risk 1000 ref 3000. The standard error of log(OR), sqrt(sum 1/count), is about:",
  "o": [
   "0.050",
   "0.027",
   "0.080",
   "0.120"
  ],
  "a": 0
 },
 {
  "section": 2,
  "d": 5,
  "t": "mc",
  "q": "Allele counts cases 600/1400 and controls 400/1600 (risk/ref). The upper 95% confidence limit for OR, exp(logOR + 1.96 SE), is about:",
  "o": [
   "1.71",
   "1.98",
   "1.48",
   "2.68"
  ],
  "a": 1
 },
 {
  "section": 2,
  "d": 5,
  "t": "mc",
  "q": "Allele counts cases 900/1100 and controls 700/1300 (risk/ref). The upper 95% confidence limit for OR, exp(logOR + 1.96 SE), is about:",
  "o": [
   "1.52",
   "1.34",
   "1.73",
   "2.33"
  ],
  "a": 2
 },
 {
  "section": 2,
  "d": 5,
  "t": "mc",
  "q": "Allele counts cases 240/760 and controls 180/820 (risk/ref). The upper 95% confidence limit for OR, exp(logOR + 1.96 SE), is about:",
  "o": [
   "1.44",
   "1.16",
   "2.41",
   "1.79"
  ],
  "a": 3
 },
 {
  "section": 2,
  "d": 5,
  "t": "sa",
  "q": "Baseline disease risk is 0.10 and OR per allele is 2.0. Using risk1 = OR*p0/(1-p0+OR*p0), give the risk for one-copy carriers to two decimal places.",
  "a": 0.18
 },
 {
  "section": 2,
  "d": 5,
  "t": "sa",
  "q": "Name the regression used for binary case-control GWAS that yields log odds ratios.",
  "a": [
   "logistic regression",
   "logistic"
  ]
 },
 {
  "section": 2,
  "d": 5,
  "t": "ms",
  "q": "Which are correct about confidence intervals for OR?",
  "o": [
   "They are symmetric on the OR scale",
   "They are built on the log scale then exponentiated",
   "Excluding 1 matches approximate 5% significance",
   "Including 1 proves the true OR is 1",
   "Width is unrelated to sample size",
   "Wider intervals mean less precise estimates"
  ],
  "a": [
   1,
   2,
   5
  ]
 },
 {
  "section": 2,
  "d": 5,
  "t": "ms",
  "q": "Which correctly contrast allelic, genotypic and additive tests?",
  "o": [
   "Allelic tests count chromosomes (2 per person)",
   "Genotypic tests compare three genotype classes",
   "Allelic tests use trait units in cm",
   "Genotypic tests use cases only",
   "Additive dosage tests a per-allele trend with 1 df",
   "Additive tests need two phenotypes"
  ],
  "a": [
   0,
   1,
   4
  ]
 },
 {
  "section": 3,
  "d": 1,
  "t": "mc",
  "q": "In a Manhattan plot, the x-axis shows:",
  "o": [
   "genomic position, chromosomes laid end to end in order",
   "phenotype value",
   "sample size",
   "allele frequency"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 1,
  "t": "mc",
  "q": "In a Manhattan plot, the y-axis shows:",
  "o": [
   "log odds ratio",
   "-log10(p-value) for association at each variant",
   "genotype dosage",
   "trait mean"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 1,
  "t": "mc",
  "q": "Alternating colours along a Manhattan plot usually encode:",
  "o": [
   "case versus control status",
   "risk versus protective alleles",
   "adjacent chromosomes, so chromosome boundaries are visible",
   "typed versus imputed SNPs"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 1,
  "t": "mc",
  "q": "A tall tower of many significant SNPs around one position on a Manhattan plot most often reflects:",
  "o": [
   "many independent causal genes stacked vertically",
   "genotyping failure at that chromosome",
   "phenotype measured in cm",
   "one locus with many variants in linkage disequilibrium with the lead SNP"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 1,
  "t": "mc",
  "q": "In a QQ plot of GWAS p-values, the diagonal line shows:",
  "o": [
   "expected -log10(p) quantiles if all null hypotheses are true",
   "the genome-wide significance threshold",
   "the causal effect size",
   "sample size per chromosome"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 1,
  "t": "sa",
  "q": "Give -log10(p) for p = 1x10^-9 (two decimal places).",
  "a": 9
 },
 {
  "section": 3,
  "d": 1,
  "t": "sa",
  "q": "Give -log10(p) for p = 5x10^-8 (two decimal places).",
  "a": 7.3
 },
 {
  "section": 3,
  "d": 1,
  "t": "sa",
  "q": "A SNP reaches -log10(p) = 8. Give the exponent of 10 in its p-value (so p = mantissa x 10^exponent).",
  "a": -8
 },
 {
  "section": 3,
  "d": 1,
  "t": "ms",
  "q": "Which readings of a Manhattan plot are correct?",
  "o": [
   "Height is odds ratio",
   "Colour always shows case status",
   "Each point is one tested variant",
   "Flat plots prove causation",
   "Height is -log10(p)",
   "A tower can reflect LD around one locus"
  ],
  "a": [
   2,
   4,
   5
  ]
 },
 {
  "section": 3,
  "d": 1,
  "t": "ms",
  "q": "Which QQ-plot patterns are correctly matched?",
  "o": [
   "Broad lift across quantiles suggests inflation",
   "Tail-only lift suggests a subset of true signals",
   "Diagonal agreement suggests well-calibrated null statistics",
   "Tail-only lift proves stratification",
   "Diagonal means every SNP is causal",
   "Broad lift means sample size is zero"
  ],
  "a": [
   0,
   1,
   2
  ]
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "Points lifting above the QQ diagonal only at the extreme tail most likely indicate:",
  "o": [
   "uniform inflation of all test statistics",
   "a subset of true associations among mostly null variants",
   "no association anywhere",
   "genotypes were not measured"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "Points departing above the diagonal broadly across all quantiles most likely indicate:",
  "o": [
   "one causal SNP only",
   "perfect quality control",
   "systematic inflation, for example population stratification, relatedness, or widespread polygenicity",
   "a single chromosome error"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "Genomic inflation factor lambda_GC is defined as:",
  "o": [
   "mean p-value times sample size",
   "top Manhattan peak divided by threshold",
   "allele frequency divided by effect size",
   "median observed chi-square divided by 0.455, the median chi-square under the null"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "Genomic control correction divides each chi-square statistic by lambda_GC to:",
  "o": [
   "rescale test statistics so the median matches the null",
   "remove all true signals",
   "change allele frequencies",
   "convert ORs to betas"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "A lambda_GC well above 1 in a study with few true loci most directly warns of:",
  "o": [
   "a larger effect allele frequency",
   "confounding such as stratification or cryptic relatedness inflating statistics",
   "perfect replication",
   "no multiple-testing burden"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "Why do linear mixed models reduce QQ inflation from relatedness and structure?",
  "o": [
   "They delete all significant SNPs",
   "They divide p-values by sample size",
   "They model genome-wide relatedness and ancestry covariance in the test",
   "They impute phenotypes"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 2,
  "t": "mc",
  "q": "On a Manhattan plot, the genome-wide significance line at p = 5x10^-8 sits at:",
  "o": [
   "5.0",
   "8.0",
   "0.05",
   "-log10(p) about 7.30"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 2,
  "t": "sa",
  "q": "Median observed chi-square is 0.60 and the null median is 0.455. Give lambda_GC to two decimal places.",
  "a": 1.32
 },
 {
  "section": 3,
  "d": 2,
  "t": "sa",
  "q": "Median observed chi-square is 0.80. Give lambda_GC to two decimal places.",
  "a": 1.76
 },
 {
  "section": 3,
  "d": 2,
  "t": "ms",
  "q": "Which statements about lambda_GC are correct?",
  "o": [
   "It is median observed chi-square over 0.455",
   "It is mean -log10(p)",
   "Values near 1 indicate calibrated median statistics",
   "Lambda below 0 always occurs",
   "Genomic control divides chi-squares by lambda",
   "It measures allele frequency"
  ],
  "a": [
   0,
   2,
   4
  ]
 },
 {
  "section": 3,
  "d": 3,
  "t": "mc",
  "q": "What is -log10(p) for p = 1x10^-3 (to two decimal places)?",
  "o": [
   "3.00",
   "2.10",
   "4.05",
   "5.00"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 3,
  "t": "mc",
  "q": "What is -log10(p) for p = 1x10^-5 (to two decimal places)?",
  "o": [
   "3.50",
   "5.00",
   "6.75",
   "7.00"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 3,
  "t": "mc",
  "q": "What is -log10(p) for p = 5x10^-8 (to two decimal places)?",
  "o": [
   "5.11",
   "9.86",
   "7.30",
   "9.30"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 3,
  "t": "mc",
  "q": "What is -log10(p) for p = 1x10^-8 (to two decimal places)?",
  "o": [
   "5.60",
   "10.80",
   "10.00",
   "8.00"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 3,
  "t": "mc",
  "q": "What is -log10(p) for p = 2.5x10^-6 (to two decimal places)?",
  "o": [
   "5.60",
   "3.92",
   "7.56",
   "7.60"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 3,
  "t": "mc",
  "q": "What is -log10(p) for p = 4x10^-10 (to two decimal places)?",
  "o": [
   "6.58",
   "9.40",
   "12.69",
   "11.40"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 3,
  "t": "sa",
  "q": "A chi-square of 60 is corrected by lambda_GC = 1.50. Give the corrected chi-square.",
  "a": 40
 },
 {
  "section": 3,
  "d": 3,
  "t": "sa",
  "q": "A chi-square of 45 is corrected by lambda_GC = 1.25. Give the corrected chi-square.",
  "a": 36
 },
 {
  "section": 3,
  "d": 3,
  "t": "sa",
  "q": "There are 1000000 tests. The smallest expected p-value under the complete null is about 1/1000000. Give its -log10 to one decimal place.",
  "a": 6
 },
 {
  "section": 3,
  "d": 3,
  "t": "ms",
  "q": "Which can inflate GWAS test statistics genome-wide?",
  "o": [
   "A single true causal SNP",
   "Population stratification",
   "Correct ancestry adjustment",
   "Cryptic relatedness between samples",
   "Independent samples only",
   "Genotyping batch differences"
  ],
  "a": [
   1,
   3,
   5
  ]
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "A SNP reaches -log10(p) = 6. Its p-value is:",
  "o": [
   "1x10^-4",
   "1x10^-8",
   "1x10^-6",
   "6x10^-6"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "A SNP reaches -log10(p) = 8. Its p-value is:",
  "o": [
   "1x10^-6",
   "1x10^-10",
   "8x10^-8",
   "1x10^-8"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "A SNP reaches -log10(p) = 10. Its p-value is:",
  "o": [
   "1x10^-10",
   "1x10^-8",
   "1x10^-12",
   "10x10^-10"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "Median observed chi-square is 0.68. With null median 0.455, lambda_GC is about:",
  "o": [
   "1.05",
   "1.49",
   "2.09",
   "1.00"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "Median observed chi-square is 0.55. With null median 0.455, lambda_GC is about:",
  "o": [
   "0.85",
   "1.69",
   "1.21",
   "1.00"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "Median observed chi-square is 0.91. With null median 0.455, lambda_GC is about:",
  "o": [
   "1.40",
   "2.80",
   "1.00",
   "2.00"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 4,
  "t": "mc",
  "q": "Median observed chi-square is 0.5. With null median 0.455, lambda_GC is about:",
  "o": [
   "1.10",
   "0.77",
   "1.54",
   "1.00"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 4,
  "t": "sa",
  "q": "Give the chi-square threshold (1 df) for two-sided p = 5x10^-8, to one decimal place.",
  "a": 29.7
 },
 {
  "section": 3,
  "d": 4,
  "t": "sa",
  "q": "Observed -log10(p) at the median QQ point should equal about 0.30 under the null (since -log10(0.5) = 0.301). If observed median -log10(p) is 0.45, give the ratio observed/expected to two decimal places.",
  "a": 1.5
 },
 {
  "section": 3,
  "d": 4,
  "t": "ms",
  "q": "Which belong on a well-drawn Manhattan plot?",
  "o": [
   "Phenotype units on y",
   "Genotype dosage on x",
   "Chromosome position axis",
   "Genome-wide significance line near -log10(p) = 7.30",
   "Sample IDs on x",
   "Distinct shading per chromosome"
  ],
  "a": [
   2,
   3,
   5
  ]
 },
 {
  "section": 3,
  "d": 5,
  "t": "mc",
  "q": "A SNP has chi-square 52.7 and lambda_GC is 1.49. After genomic control its corrected chi-square is about:",
  "o": [
   "22.9",
   "35.3",
   "52.9",
   "50.3"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 5,
  "t": "mc",
  "q": "A SNP has chi-square 40.0 and lambda_GC is 1.25. After genomic control its corrected chi-square is about:",
  "o": [
   "20.8",
   "48.0",
   "32.0",
   "47.0"
  ],
  "a": 2
 },
 {
  "section": 3,
  "d": 5,
  "t": "mc",
  "q": "A SNP has chi-square 90.0 and lambda_GC is 1.50. After genomic control its corrected chi-square is about:",
  "o": [
   "39.0",
   "90.0",
   "75.0",
   "60.0"
  ],
  "a": 3
 },
 {
  "section": 3,
  "d": 5,
  "t": "mc",
  "q": "Under the null, the median of a chi-square statistic with 1 degree of freedom is about:",
  "o": [
   "0.455",
   "0.050",
   "1.000",
   "0.680"
  ],
  "a": 0
 },
 {
  "section": 3,
  "d": 5,
  "t": "mc",
  "q": "A study has lambda_GC = 1.20. What median observed chi-square does this imply (null median 0.455)?",
  "o": [
   "0.455",
   "0.546",
   "1.200",
   "0.300"
  ],
  "a": 1
 },
 {
  "section": 3,
  "d": 5,
  "t": "sa",
  "q": "Name the plot with chromosomes end to end on x and -log10(p) on y.",
  "a": [
   "manhattan plot",
   "manhattan"
  ]
 },
 {
  "section": 3,
  "d": 5,
  "t": "sa",
  "q": "Name the plot comparing observed and expected p-value quantiles.",
  "a": [
   "qq plot",
   "qq",
   "quantile-quantile plot"
  ]
 },
 {
  "section": 3,
  "d": 5,
  "t": "sa",
  "q": "Name the median-chi-square inflation factor compared with 0.455.",
  "a": [
   "lambda gc",
   "genomic inflation factor",
   "lambda"
  ]
 },
 {
  "section": 3,
  "d": 5,
  "t": "ms",
  "q": "Which statements about -log10(p) are correct?",
  "o": [
   "Larger values mean smaller p-values",
   "-log10(p) equals the odds ratio",
   "Smaller values mean stronger evidence",
   "p = 1e-8 gives 8",
   "The 5e-8 threshold gives about 7.30",
   "p = 0.05 gives 5"
  ],
  "a": [
   0,
   3,
   4
  ]
 },
 {
  "section": 3,
  "d": 5,
  "t": "ms",
  "q": "Which responses to inflation are appropriate?",
  "o": [
   "Delete all chromosomes",
   "Check ancestry and relatedness",
   "Use mixed models or well-calibrated covariates",
   "Report only uncorrected p-values",
   "Lower the sample size deliberately",
   "Examine QQ shape, not only the tail"
  ],
  "a": [
   1,
   2,
   5
  ]
 },
 {
  "section": 4,
  "d": 1,
  "t": "mc",
  "q": "The Bonferroni correction controls the family-wise error rate by:",
  "o": [
   "testing each variant at alpha times number of tests",
   "using p < 0.05 for every SNP",
   "testing each variant at alpha divided by the number of tests",
   "removing all significant SNPs"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 1,
  "t": "mc",
  "q": "Family-wise error rate is:",
  "o": [
   "expected proportion of false positives among rejections",
   "mean p-value",
   "allele frequency",
   "probability of at least one false positive among all tests"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 1,
  "t": "mc",
  "q": "Testing 1000000 independent null variants at unadjusted p < 0.05 is expected to give about how many false positives?",
  "o": [
   "50000",
   "5",
   "50",
   "0"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 1,
  "t": "mc",
  "q": "The standard genome-wide significance threshold 5x10^-8 comes from:",
  "o": [
   "0.05 divided by 22 chromosomes",
   "0.05 divided by about 1000000 effective independent common-variant tests",
   "sample size 50000 alone",
   "Bonferroni on 1000 genes"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 1,
  "t": "mc",
  "q": "Why is the effective number of tests about 10^6 rather than every typed plus imputed SNP?",
  "o": [
   "Imputed SNPs are never tested",
   "Typed SNPs are all independent",
   "Linkage disequilibrium means neighbouring variants are correlated, so tests are not all independent",
   "Chromosomes are tested as one"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 1,
  "t": "mc",
  "q": "A p-value of 1x10^-6 in a GWAS with threshold 5x10^-8 is:",
  "o": [
   "proof of a causal SNP",
   "genome-wide significant",
   "equivalent to p = 0.05",
   "suggestive but below genome-wide significance; replication is needed"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 1,
  "t": "sa",
  "q": "Give the Bonferroni threshold alpha/m for alpha = 0.05 and m = 1000000, as a decimal in scientific form (e.g. 5e-8).",
  "a": 5.0000000000000004e-8
 },
 {
  "section": 4,
  "d": 1,
  "t": "sa",
  "q": "Give the Bonferroni threshold alpha/m for alpha = 0.05 and m = 500000, as a decimal in scientific form (e.g. 5e-8).",
  "a": 1.0000000000000001e-7
 },
 {
  "section": 4,
  "d": 1,
  "t": "ms",
  "q": "Which statements about Bonferroni correction are correct?",
  "o": [
   "Threshold equals alpha divided by number of tests",
   "0.05/1000000 gives 5x10^-8",
   "Threshold equals alpha times tests",
   "It controls false discovery proportion directly",
   "It controls family-wise error",
   "It needs no count of tests"
  ],
  "a": [
   0,
   1,
   4
  ]
 },
 {
  "section": 4,
  "d": 1,
  "t": "ms",
  "q": "Which are correct about genome-wide significance?",
  "o": [
   "p = 1x10^-6 passes 5x10^-8",
   "Significance proves the lead SNP is causal",
   "5x10^-8 corresponds to -log10(p) about 7.30",
   "Unadjusted 0.05 is genome-wide for 1M SNPs",
   "Effective tests are fewer than nominal imputed variants due to LD",
   "Replication strengthens a novel locus"
  ],
  "a": [
   2,
   4,
   5
  ]
 },
 {
  "section": 4,
  "d": 2,
  "t": "mc",
  "q": "After imputation to 10 million variants, why can the 5x10^-8 threshold still be approximately appropriate for common variants?",
  "o": [
   "Effective independent tests rise far less than nominal count because of LD",
   "Because 10 million tests at 5x10^-8 give zero false positives",
   "Because imputed variants are typed",
   "Because Bonferroni uses sample size"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 2,
  "t": "mc",
  "q": "Genome-wide significance alone does not prove a SNP is causal mainly because:",
  "o": [
   "p-values measure effect size",
   "the lead SNP may only be in LD with the causal variant",
   "Manhattan plots hide loci",
   "controls cannot be used"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 2,
  "t": "mc",
  "q": "False-discovery-rate methods differ from Bonferroni mainly because FDR controls:",
  "o": [
   "probability of any false positive at all costs",
   "allele frequency",
   "expected proportion of false positives among declared discoveries",
   "sample size"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 2,
  "t": "mc",
  "q": "Winner's curse in GWAS means:",
  "o": [
   "all effects are underestimated",
   "replication always fails",
   "p-values are too small",
   "effects passing significance in discovery are upwardly biased on average"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 2,
  "t": "mc",
  "q": "Why require independent replication of a novel GWAS locus?",
  "o": [
   "To confirm the signal is not a false positive or study-specific artefact",
   "Replication changes the genotypes",
   "Discovery p-values are never computed",
   "Replication uses the same samples"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 2,
  "t": "mc",
  "q": "For a sequencing scan of many rare variants, the appropriate significance threshold is generally:",
  "o": [
   "always 0.05",
   "stricter than 5x10^-8 because effective test numbers and variant classes differ",
   "looser because rare means safe",
   "exactly the allele frequency"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 2,
  "t": "sa",
  "q": "Give the Bonferroni threshold alpha/m for alpha = 0.05 and m = 2000000, as a decimal in scientific form (e.g. 5e-8).",
  "a": 2.5000000000000002e-8
 },
 {
  "section": 4,
  "d": 2,
  "t": "sa",
  "q": "With m = 1000000 tests and alpha = 0.05, give -log10 of the Bonferroni threshold to two decimal places.",
  "a": 7.3
 },
 {
  "section": 4,
  "d": 2,
  "t": "sa",
  "q": "With m = 10000 tests and alpha = 0.05, give -log10 of the Bonferroni threshold to two decimal places.",
  "a": 5.3
 },
 {
  "section": 4,
  "d": 2,
  "t": "ms",
  "q": "Which consequences follow from 1000000 null tests at p < 0.05?",
  "o": [
   "About 50000 false positives expected",
   "Most small p-values near 0.01 are not genome-wide signals",
   "Multiple-testing correction is essential",
   "About 5 false positives expected",
   "No correction is needed",
   "Every p < 0.05 SNP is causal"
  ],
  "a": [
   0,
   1,
   2
  ]
 },
 {
  "section": 4,
  "d": 3,
  "t": "mc",
  "q": "Bonferroni threshold at family-wise alpha = 0.05 for m = 100 tests is:",
  "o": [
   "5x10^-2",
   "5x10^-6",
   "5x10^-4",
   "5x10^-3"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 3,
  "t": "mc",
  "q": "Bonferroni threshold at family-wise alpha = 0.05 for m = 1000 tests is:",
  "o": [
   "5x10^-3",
   "5x10^-7",
   "5x10^-4",
   "5x10^-5"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 3,
  "t": "mc",
  "q": "Bonferroni threshold at family-wise alpha = 0.05 for m = 10000 tests is:",
  "o": [
   "5x10^-6",
   "5x10^-4",
   "5x10^-8",
   "5x10^-5"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 3,
  "t": "mc",
  "q": "Bonferroni threshold at family-wise alpha = 0.05 for m = 100000 tests is:",
  "o": [
   "5x10^-5",
   "5x10^-7",
   "5x10^-9",
   "5x10^-6"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 3,
  "t": "mc",
  "q": "Bonferroni threshold at family-wise alpha = 0.05 for m = 1000000 tests is:",
  "o": [
   "5x10^-6",
   "5x10^-10",
   "5x10^-8",
   "5x10^-7"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 3,
  "t": "mc",
  "q": "Bonferroni threshold at family-wise alpha = 0.05 for m = 10000000 tests is:",
  "o": [
   "5x10^-7",
   "5x10^-11",
   "5x10^-8",
   "5x10^-9"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 3,
  "t": "sa",
  "q": "With m = 1000000 tests at unadjusted p < 0.05, how many false positives are expected?",
  "a": 50000
 },
 {
  "section": 4,
  "d": 3,
  "t": "sa",
  "q": "With m = 1000000 tests at p < 5x10^-8, how many false positives are expected under the null?",
  "a": 0.05
 },
 {
  "section": 4,
  "d": 3,
  "t": "ms",
  "q": "Which statements about effective independent tests are correct?",
  "o": [
   "LD correlates neighbouring SNP tests",
   "Every imputed SNP is fully independent",
   "Common-variant effective tests in Europeans are roughly 10^6",
   "Effective tests equal sample size",
   "Denser sequencing can change the appropriate threshold",
   "LD has no effect on thresholds"
  ],
  "a": [
   0,
   2,
   4
  ]
 },
 {
  "section": 4,
  "d": 3,
  "t": "ms",
  "q": "Which are valid responses to a merely suggestive GWAS hit?",
  "o": [
   "Declare proof from discovery alone",
   "Seek replication in independent samples",
   "Ignore multiple testing",
   "Increase sample size in follow-up",
   "Change threshold after seeing p",
   "Treat causal claims as provisional"
  ],
  "a": [
   1,
   3,
   5
  ]
 },
 {
  "section": 4,
  "d": 4,
  "t": "mc",
  "q": "For m = 500000 tests, -log10 of the Bonferroni threshold (alpha = 0.05) is about:",
  "o": [
   "7.00",
   "5.95",
   "8.40",
   "6.00"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 4,
  "t": "mc",
  "q": "For m = 2000000 tests, -log10 of the Bonferroni threshold (alpha = 0.05) is about:",
  "o": [
   "6.46",
   "7.60",
   "9.12",
   "6.60"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 4,
  "t": "mc",
  "q": "For m = 5000000 tests, -log10 of the Bonferroni threshold (alpha = 0.05) is about:",
  "o": [
   "6.80",
   "9.60",
   "8.00",
   "7.00"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 4,
  "t": "mc",
  "q": "For m = 200000 tests, -log10 of the Bonferroni threshold (alpha = 0.05) is about:",
  "o": [
   "5.61",
   "7.92",
   "5.60",
   "6.60"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 4,
  "t": "mc",
  "q": "With m = 1000000 tests at per-test threshold p = 5x10^-2, how many false positives are expected under the null?",
  "o": [
   "50000",
   "25000",
   "100000",
   "500000"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 4,
  "t": "mc",
  "q": "With m = 1000000 tests at per-test threshold p = 1x10^-6, how many false positives are expected under the null?",
  "o": [
   "0.5",
   "1.0",
   "2.0",
   "10.0"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 4,
  "t": "sa",
  "q": "With m = 400000 tests at p < 1x10^-5, how many false positives are expected?",
  "a": 4
 },
 {
  "section": 4,
  "d": 4,
  "t": "sa",
  "q": "A threshold is 2.5x10^-9 at alpha = 0.05. How many tests m does this imply?",
  "a": 20000000
 },
 {
  "section": 4,
  "d": 4,
  "t": "sa",
  "q": "With m = 250000 tests at p < 2x10^-8, how many false positives are expected under the null?",
  "a": 0.005
 },
 {
  "section": 4,
  "d": 4,
  "t": "ms",
  "q": "Which statements about winner's curse are correct?",
  "o": [
   "All discovery effects are exact",
   "Shrinkage proves no association",
   "Discovery-selected effects tend to be overestimated",
   "Replication estimates often shrink toward smaller effects",
   "Winner's curse affects only controls",
   "Independent replication helps calibrate effects"
  ],
  "a": [
   2,
   3,
   5
  ]
 },
 {
  "section": 4,
  "d": 5,
  "t": "mc",
  "q": "With m = 200000 tests at per-test threshold p = 1x10^-5, how many false positives are expected under the null?",
  "o": [
   "1.0",
   "4.0",
   "2.0",
   "20.0"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 5,
  "t": "mc",
  "q": "With m = 500000 tests at per-test threshold p = 5x10^-2, how many false positives are expected under the null?",
  "o": [
   "12500",
   "50000",
   "250000",
   "25000"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 5,
  "t": "mc",
  "q": "A Bonferroni threshold of 5x10^-8 at alpha = 0.05 implies how many tests m = 0.05/threshold?",
  "o": [
   "1000000",
   "500000",
   "2000000",
   "100000"
  ],
  "a": 0
 },
 {
  "section": 4,
  "d": 5,
  "t": "mc",
  "q": "A Bonferroni threshold of 1x10^-7 at alpha = 0.05 implies how many tests m = 0.05/threshold?",
  "o": [
   "250000",
   "500000",
   "1000000",
   "50000"
  ],
  "a": 1
 },
 {
  "section": 4,
  "d": 5,
  "t": "mc",
  "q": "For m = 2 million tests, the Bonferroni threshold at alpha = 0.05 is:",
  "o": [
   "2.5x10^-7",
   "2.5x10^-9",
   "2.5x10^-8",
   "5x10^-8 always"
  ],
  "a": 2
 },
 {
  "section": 4,
  "d": 5,
  "t": "mc",
  "q": "For m = 5 million tests, the Bonferroni threshold at alpha = 0.05 is:",
  "o": [
   "1x10^-7",
   "1x10^-9",
   "5x10^-8 always",
   "1x10^-8"
  ],
  "a": 3
 },
 {
  "section": 4,
  "d": 5,
  "t": "sa",
  "q": "Name the correction that divides alpha by the number of tests.",
  "a": [
   "bonferroni",
   "bonferroni correction"
  ]
 },
 {
  "section": 4,
  "d": 5,
  "t": "sa",
  "q": "Name the error rate controlled by Bonferroni: probability of at least one false positive.",
  "a": [
   "family-wise error rate",
   "familywise error rate",
   "fwer"
  ]
 },
 {
  "section": 4,
  "d": 5,
  "t": "ms",
  "q": "Which distinguish FWER from FDR?",
  "o": [
   "FWER is chance of any false positive",
   "FDR guarantees zero false positives",
   "FWER is proportion among rejections",
   "FDR targets proportion of false discoveries",
   "Bonferroni aims at FWER control",
   "Both equal allele frequency"
  ],
  "a": [
   0,
   3,
   4
  ]
 },
 {
  "section": 4,
  "d": 5,
  "t": "ms",
  "q": "Which legitimately change an appropriate genome-wide threshold?",
  "o": [
   "Phenotype name alone",
   "Effective number of independent tests",
   "LD correlation among tested variants",
   "Array brand alone",
   "Always 0.05 regardless of tests",
   "Variant frequency spectrum and ancestry LD structure"
  ],
  "a": [
   1,
   2,
   5
  ]
 },
 {
  "section": 5,
  "d": 1,
  "t": "mc",
  "q": "Linkage disequilibrium (LD) between two SNPs means:",
  "o": [
   "their alleles are associated in the population beyond chance",
   "they lie on different chromosomes",
   "they have identical allele frequencies",
   "they are both causal"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 1,
  "t": "mc",
  "q": "r^2 between two biallelic variants measures:",
  "o": [
   "recombination fraction in percent",
   "squared correlation of allele dosages, 0 for independence to 1 for perfect correlation",
   "physical distance in kb",
   "posterior probability of causality"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 1,
  "t": "mc",
  "q": "D measures LD as:",
  "o": [
   "distance between genes",
   "number of recombinant offspring",
   "difference between observed AB haplotype frequency and the product of allele frequencies",
   "effect size"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 1,
  "t": "mc",
  "q": "D' rescales D by:",
  "o": [
   "sample size",
   "phenotype variance",
   "number of chromosomes",
   "the maximum D possible given allele frequencies, so different allele frequencies can be compared"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 1,
  "t": "mc",
  "q": "Recombination reduces LD over generations because:",
  "o": [
   "crossovers shuffle alleles onto new haplotype backgrounds",
   "mutations erase SNPs",
   "selection removes all haplotypes",
   "genotyping arrays fail"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 1,
  "t": "sa",
  "q": "Haplotype counts AB 400, Ab 100, aB 100, ab 400. Give r^2 to two decimal places.",
  "a": 0.36
 },
 {
  "section": 5,
  "d": 1,
  "t": "sa",
  "q": "Haplotype counts AB 450, Ab 50, aB 50, ab 450. Give r^2 to two decimal places.",
  "a": 0.64
 },
 {
  "section": 5,
  "d": 1,
  "t": "sa",
  "q": "Haplotype counts AB 300, Ab 200, aB 200, ab 300. Give r^2 to two decimal places.",
  "a": 0.04
 },
 {
  "section": 5,
  "d": 1,
  "t": "ms",
  "q": "Which statements about LD are correct?",
  "o": [
   "LD is population association between alleles",
   "Recombination decays LD over generations",
   "LD requires physical linkage in a pedigree",
   "LD is measured only by distance",
   "r^2 ranges from 0 to 1",
   "LD means two SNPs have identical alleles"
  ],
  "a": [
   0,
   1,
   4
  ]
 },
 {
  "section": 5,
  "d": 1,
  "t": "ms",
  "q": "Which correctly contrast D and r^2?",
  "o": [
   "D is always between 0 and 1",
   "r^2 equals physical distance",
   "D depends on allele frequencies and haplotype frequency",
   "D prime is a p-value",
   "r^2 is squared dosage correlation",
   "r^2 near 1 means strong tagging"
  ],
  "a": [
   2,
   4,
   5
  ]
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "A tag SNP with r^2 = 0.9 to an untyped causal variant will:",
  "o": [
   "show no association",
   "capture most of the causal signal, with association chi-square attenuated by roughly r^2",
   "prove it is causal",
   "have identical alleles always"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "The lead (top) SNP in a GWAS locus is:",
  "o": [
   "always the causal SNP",
   "the first SNP typed on the array",
   "the most significant observed SNP, which need not be the causal variant",
   "the SNP nearest the gene"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "A 95% credible set in fine-mapping is:",
  "o": [
   "SNPs with p < 0.05",
   "all SNPs within 1 Mb",
   "SNPs typed on the array",
   "the smallest set of SNPs whose posterior probabilities of causality sum to at least 0.95"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "Conditional analysis at a locus asks:",
  "o": [
   "whether a SNP signal remains after accounting for the lead SNP or other candidate causal variants",
   "whether phenotypes are normal",
   "whether samples are related",
   "how many SNPs were typed"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "Trans-ancestry fine-mapping helps narrow causal variants because:",
  "o": [
   "ancestry changes genotypes",
   "LD patterns differ between ancestries, so shared signals pinpoint the common causal variant",
   "causal variants differ by ancestry always",
   "arrays are ancestry-specific"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "Colocalisation with an eQTL at a GWAS locus suggests:",
  "o": [
   "expression is unrelated to disease",
   "the locus has no causal variant",
   "the same variant may affect both gene expression and the trait, supporting a mechanism",
   "LD is zero"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 2,
  "t": "mc",
  "q": "LD typically extends over:",
  "o": [
   "exactly one base pair",
   "whole chromosomes always",
   "only within one exon always",
   "variable distances, often tens to hundreds of kilobases, shaped by recombination and history"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 2,
  "t": "sa",
  "q": "Haplotype counts AB 100, Ab 400, aB 100, ab 400. Give r^2 to two decimal places.",
  "a": 0
 },
 {
  "section": 5,
  "d": 2,
  "t": "sa",
  "q": "Haplotype counts AB 400, Ab 100, aB 100, ab 400. Give D to two decimal places.",
  "a": 0.15
 },
 {
  "section": 5,
  "d": 2,
  "t": "ms",
  "q": "Which are goals of fine-mapping?",
  "o": [
   "Narrow a locus to plausible causal variants",
   "Separate correlated signals by conditional analysis",
   "Use differing LD across ancestries to sharpen localization",
   "Prove causality from lead SNP rank alone",
   "Ignore functional data",
   "Reduce every locus to one typed SNP automatically"
  ],
  "a": [
   0,
   1,
   2
  ]
 },
 {
  "section": 5,
  "d": 3,
  "t": "mc",
  "q": "Haplotype counts AB 400, Ab 100, aB 100, ab 400. What is r^2 between the loci (to two decimal places)?",
  "o": [
   "0.36",
   "0.18",
   "0.52",
   "0.60"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 3,
  "t": "mc",
  "q": "Haplotype counts AB 450, Ab 50, aB 50, ab 450. What is r^2 between the loci (to two decimal places)?",
  "o": [
   "0.32",
   "0.64",
   "0.93",
   "0.80"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 3,
  "t": "mc",
  "q": "Haplotype counts AB 300, Ab 200, aB 200, ab 300. What is r^2 between the loci (to two decimal places)?",
  "o": [
   "0.02",
   "0.06",
   "0.04",
   "0.20"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 3,
  "t": "mc",
  "q": "Haplotype counts AB 480, Ab 20, aB 120, ab 380. What is r^2 between the loci (to two decimal places)?",
  "o": [
   "0.27",
   "0.78",
   "0.90",
   "0.54"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 3,
  "t": "mc",
  "q": "Haplotype counts AB 400, Ab 100, aB 100, ab 400. What is D = P(AB) - P(A)P(B) (to two decimal places)?",
  "o": [
   "0.15",
   "0.08",
   "0.24",
   "-0.15"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 3,
  "t": "mc",
  "q": "Haplotype counts AB 300, Ab 200, aB 200, ab 300. What is D = P(AB) - P(A)P(B) (to two decimal places)?",
  "o": [
   "0.02",
   "0.05",
   "0.08",
   "-0.05"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 3,
  "t": "sa",
  "q": "Haplotype counts AB 300, Ab 200, aB 200, ab 300. Give D to two decimal places.",
  "a": 0.05
 },
 {
  "section": 5,
  "d": 3,
  "t": "sa",
  "q": "Haplotype counts AB 400, Ab 100, aB 100, ab 400. Give D' to two decimal places.",
  "a": 0.6
 },
 {
  "section": 5,
  "d": 3,
  "t": "sa",
  "q": "Haplotype counts AB 450, Ab 50, aB 50, ab 450. Give D' to two decimal places.",
  "a": 0.8
 },
 {
  "section": 5,
  "d": 3,
  "t": "ms",
  "q": "Which statements about credible sets are correct?",
  "o": [
   "Membership is ranked by posterior probability",
   "Any SNP with p < 0.05 belongs",
   "A 95% set aims to contain the causal variant with 95% probability under the model",
   "Set always contains exactly one SNP",
   "Set size shrinks with stronger localization data",
   "Posterior sums to sample size"
  ],
  "a": [
   0,
   2,
   4
  ]
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "Haplotype counts AB 450, Ab 50, aB 50, ab 450. What is D = P(AB) - P(A)P(B) (to two decimal places)?",
  "o": [
   "0.10",
   "0.32",
   "0.20",
   "-0.20"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "Haplotype counts AB 400, Ab 100, aB 100, ab 400. What is D' (to two decimal places)?",
  "o": [
   "0.33",
   "0.36",
   "0.78",
   "0.60"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "Haplotype counts AB 450, Ab 50, aB 50, ab 450. What is D' (to two decimal places)?",
  "o": [
   "0.80",
   "0.44",
   "0.64",
   "1.00"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "Haplotype counts AB 300, Ab 200, aB 200, ab 300. What is D' (to two decimal places)?",
  "o": [
   "0.11",
   "0.20",
   "0.04",
   "0.26"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "A causal variant has chi-square 80. A tag SNP has r^2 = 0.36 with it. Approximately what chi-square is expected at the tag (same sample)?",
  "o": [
   "17.3",
   "43.2",
   "28.8",
   "80.0"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "A causal variant has chi-square 50. A tag SNP has r^2 = 0.64 with it. Approximately what chi-square is expected at the tag (same sample)?",
  "o": [
   "19.2",
   "48.0",
   "50.0",
   "32.0"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 4,
  "t": "mc",
  "q": "A causal variant has chi-square 100. A tag SNP has r^2 = 0.9 with it. Approximately what chi-square is expected at the tag (same sample)?",
  "o": [
   "90.0",
   "54.0",
   "135.0",
   "100.0"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 4,
  "t": "sa",
  "q": "Haplotype counts AB 300, Ab 200, aB 200, ab 300. Give D' to two decimal places.",
  "a": 0.2
 },
 {
  "section": 5,
  "d": 4,
  "t": "sa",
  "q": "Causal chi-square is 120 and a tag has r^2 = 0.50. Give the expected tag chi-square.",
  "a": 60
 },
 {
  "section": 5,
  "d": 4,
  "t": "ms",
  "q": "Which weaken or break LD over time?",
  "o": [
   "Genotyping more samples in one generation",
   "Recombination between loci",
   "Imputation alone",
   "Gene conversion and mutation over long scales",
   "Phenotype measurement",
   "Population history mixing haplotypes"
  ],
  "a": [
   1,
   3,
   5
  ]
 },
 {
  "section": 5,
  "d": 5,
  "t": "mc",
  "q": "SNP posterior causality probabilities sorted descending are [0.62, 0.21, 0.09, 0.04, 0.04]. What is the size of the smallest 95% credible set?",
  "o": [
   "3",
   "4",
   "5",
   "6"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 5,
  "t": "mc",
  "q": "SNP posterior causality probabilities sorted descending are [0.5, 0.3, 0.1, 0.05, 0.05]. What is the size of the smallest 95% credible set?",
  "o": [
   "3",
   "5",
   "4",
   "6"
  ],
  "a": 2
 },
 {
  "section": 5,
  "d": 5,
  "t": "mc",
  "q": "SNP posterior causality probabilities sorted descending are [0.8, 0.1, 0.05, 0.03, 0.02]. What is the size of the smallest 95% credible set?",
  "o": [
   "2",
   "4",
   "5",
   "3"
  ],
  "a": 3
 },
 {
  "section": 5,
  "d": 5,
  "t": "mc",
  "q": "If r^2 = 0.36, the correlation r (positive) is:",
  "o": [
   "0.60",
   "0.36",
   "0.42",
   "0.78"
  ],
  "a": 0
 },
 {
  "section": 5,
  "d": 5,
  "t": "mc",
  "q": "If r^2 = 0.64, the correlation r (positive) is:",
  "o": [
   "0.64",
   "0.80",
   "0.56",
   "1.04"
  ],
  "a": 1
 },
 {
  "section": 5,
  "d": 5,
  "t": "sa",
  "q": "Posterior probabilities sorted are 0.62, 0.21, 0.09, 0.04, 0.04. How many SNPs are in the smallest 95% credible set?",
  "a": 4
 },
 {
  "section": 5,
  "d": 5,
  "t": "sa",
  "q": "Name the squared correlation between variant dosages that measures LD for tagging.",
  "a": [
   "r squared",
   "r^2",
   "r2"
  ]
 },
 {
  "section": 5,
  "d": 5,
  "t": "sa",
  "q": "Name the smallest SNP set whose causal posterior probabilities sum to at least 0.95.",
  "a": [
   "credible set",
   "95% credible set"
  ]
 },
 {
  "section": 5,
  "d": 5,
  "t": "ms",
  "q": "Which follow from r^2 = 0.64 between tag and causal variants?",
  "o": [
   "Tag must be causal",
   "Signal is fully independent",
   "Tag association chi-square is roughly 64% of causal chi-square at same N",
   "Correlation magnitude is 0.8",
   "LD is zero",
   "Tagging captures most but not all signal"
  ],
  "a": [
   2,
   3,
   5
  ]
 },
 {
  "section": 5,
  "d": 5,
  "t": "ms",
  "q": "Which support a causal claim beyond a Manhattan peak?",
  "o": [
   "Functional assay of the variant",
   "Lead SNP rank alone",
   "Proximity to a gene alone",
   "Colocalisation with a molecular trait such as expression",
   "Replication and conditional analysis",
   "Tower height alone"
  ],
  "a": [
   0,
   3,
   4
  ]
 },
 {
  "section": 6,
  "d": 1,
  "t": "mc",
  "q": "A polygenic risk score (PRS) for a person is:",
  "o": [
   "count of diseases diagnosed",
   "mean allele frequency",
   "a weighted sum over SNPs of effect size times genotype dosage",
   "single causal SNP genotype"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 1,
  "t": "mc",
  "q": "Effect weights in a PRS usually come from:",
  "o": [
   "the target sample being predicted",
   "pedigree LOD scores",
   "random assignments",
   "a discovery GWAS, as log odds ratios or trait betas per allele"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 1,
  "t": "mc",
  "q": "Why must PRS discovery and target samples be independent?",
  "o": [
   "Overlap leaks information and inflates apparent prediction",
   "Targets cannot have genotypes",
   "Discovery samples have no phenotypes",
   "Weights need target phenotypes always"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 1,
  "t": "mc",
  "q": "Clumping in PRS construction:",
  "o": [
   "groups participants into clusters",
   "removes SNPs in LD so one representative per correlated set remains, keeping the strongest",
   "deletes all significant SNPs",
   "imputes phenotypes"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 1,
  "t": "mc",
  "q": "LDpred-style Bayesian PRS methods mainly add:",
  "o": [
   "one SNP per chromosome only",
   "pedigree relatedness",
   "shrinkage and LD modelling of many small effects together",
   "environmental exposures"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 1,
  "t": "mc",
  "q": "PRS portability across ancestries drops mainly because:",
  "o": [
   "DNA differs chemically by ancestry",
   "PRS uses no genotypes",
   "traits have no genetic component",
   "LD, allele frequencies and effect tagging differ, so European-trained weights tag causality worse elsewhere"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 1,
  "t": "sa",
  "q": "Betas [0.18, 0.12, -0.08, 0.25] and dosages [2, 1, 2, 0]. Give the PRS sum to two decimal places.",
  "a": 0.32
 },
 {
  "section": 6,
  "d": 1,
  "t": "sa",
  "q": "Betas [0.1, 0.2, 0.05] and dosages [1, 2, 1]. Give the PRS sum to two decimal places.",
  "a": 0.55
 },
 {
  "section": 6,
  "d": 1,
  "t": "ms",
  "q": "Which statements about PRS construction are correct?",
  "o": [
   "Scores count only causal SNPs",
   "Scores sum beta times dosage over SNPs",
   "Discovery weights must be estimated without target leakage",
   "Weights come from target phenotypes",
   "LD is irrelevant to PRS",
   "LD must be clumped or modelled"
  ],
  "a": [
   1,
   2,
   5
  ]
 },
 {
  "section": 6,
  "d": 1,
  "t": "ms",
  "q": "Which are established PRS limitations?",
  "o": [
   "Ancestry portability is limited",
   "Rare variants are largely missed by common-SNP scores",
   "PRS proves individual destiny",
   "PRS captures all heritability",
   "Prediction is probabilistic, not deterministic",
   "PRS needs no calibration"
  ],
  "a": [
   0,
   1,
   4
  ]
 },
 {
  "section": 6,
  "d": 2,
  "t": "mc",
  "q": "Winner's curse in PRS training means discovery betas for selected SNPs tend to:",
  "o": [
   "overestimate true effects, so shrinkage or independent estimation helps",
   "be exactly unbiased always",
   "always be zero",
   "apply only to rare diseases"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 2,
  "t": "mc",
  "q": "A high PRS indicates:",
  "o": [
   "destiny: disease is guaranteed",
   "higher average risk in a group with that score, not certain disease for an individual",
   "no modifiable risk remains",
   "a monogenic diagnosis"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 2,
  "t": "mc",
  "q": "Missing heritability refers to:",
  "o": [
   "genotypes missing on arrays only",
   "phenotypes never measured",
   "trait heritability not explained by known GWAS variants, including rare variants and other architecture",
   "samples excluded by QC"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 2,
  "t": "mc",
  "q": "SNP heritability estimates:",
  "o": [
   "total heritability from twins",
   "proportion caused by one gene",
   "disease prevalence",
   "proportion of trait variance tagged by measured common SNPs in the study population"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 2,
  "t": "mc",
  "q": "Standardising a PRS to mean 0 and SD 1 in a reference sample makes:",
  "o": [
   "scores comparable as standard-deviation units, e.g. OR per 1 SD",
   "all risks equal",
   "betas become p-values",
   "ancestry irrelevant"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 2,
  "t": "mc",
  "q": "Clinical use of a PRS additionally requires evidence of:",
  "o": [
   "only a discovery p-value",
   "calibration and usefulness for decisions in the target population, beyond association alone",
   "a tall Manhattan tower",
   "genotyping array brand"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 2,
  "t": "sa",
  "q": "Betas [0.3, -0.1, 0.15] and dosages [0, 1, 2]. Give the PRS sum to two decimal places.",
  "a": 0.2
 },
 {
  "section": 6,
  "d": 2,
  "t": "sa",
  "q": "One independent SNP has freq 0.30 and beta 0.20. Give its PRS variance component 2pq beta^2 to four decimal places.",
  "a": 0.0168
 },
 {
  "section": 6,
  "d": 2,
  "t": "sa",
  "q": "One independent SNP has freq 0.50 and beta 0.30. Give its PRS variance component 2pq beta^2 to four decimal places.",
  "a": 0.045
 },
 {
  "section": 6,
  "d": 2,
  "t": "ms",
  "q": "Which can improve PRS performance?",
  "o": [
   "Smaller discovery samples",
   "Using target outcomes to fit weights",
   "Larger discovery GWAS",
   "Ignoring allele frequencies",
   "LD-aware Bayesian shrinkage",
   "Ancestry-matched training and validation"
  ],
  "a": [
   2,
   4,
   5
  ]
 },
 {
  "section": 6,
  "d": 3,
  "t": "mc",
  "q": "PRS betas are [0.18, 0.12, -0.08, 0.25] and dosages are [2, 1, 2, 0]. What is the PRS sum beta x dosage?",
  "o": [
   "0.19",
   "0.57",
   "0.32",
   "0.07"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 3,
  "t": "mc",
  "q": "PRS betas are [0.1, 0.2, 0.05] and dosages are [1, 2, 1]. What is the PRS sum beta x dosage?",
  "o": [
   "0.33",
   "0.80",
   "0.30",
   "0.55"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 3,
  "t": "mc",
  "q": "PRS betas are [0.3, -0.1, 0.15, 0.05] and dosages are [0, 1, 2, 2]. What is the PRS sum beta x dosage?",
  "o": [
   "0.30",
   "0.18",
   "0.55",
   "0.05"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 3,
  "t": "mc",
  "q": "PRS betas are [0.12, 0.12, 0.12] and dosages are [2, 0, 1]. What is the PRS sum beta x dosage?",
  "o": [
   "0.22",
   "0.36",
   "0.61",
   "0.11"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 3,
  "t": "mc",
  "q": "PRS betas are [-0.2, 0.25] and dosages are [1, 2]. What is the PRS sum beta x dosage?",
  "o": [
   "0.18",
   "0.55",
   "0.30",
   "0.05"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 3,
  "t": "mc",
  "q": "PRS betas are [0.05, 0.07, 0.09, 0.11] and dosages are [2, 2, 1, 0]. What is the PRS sum beta x dosage?",
  "o": [
   "0.20",
   "0.58",
   "0.08",
   "0.33"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 3,
  "t": "sa",
  "q": "One independent SNP has freq 0.20 and beta 0.30. Give its PRS variance component 2pq beta^2 to four decimal places.",
  "a": 0.0288
 },
 {
  "section": 6,
  "d": 3,
  "t": "sa",
  "q": "PRS log-odds coefficient is 0.50 per SD. Give the odds ratio per SD, exp(0.50), to two decimal places.",
  "a": 1.65
 },
 {
  "section": 6,
  "d": 3,
  "t": "ms",
  "q": "Which statements about variance explained are correct?",
  "o": [
   "Independent SNP variance terms are 2pq beta^2",
   "Many small effects can sum to useful variance",
   "PRS variance is not the same as disease certainty",
   "One SNP must explain all variance",
   "Variance terms use beta alone",
   "Frequencies never matter"
  ],
  "a": [
   0,
   1,
   2
  ]
 },
 {
  "section": 6,
  "d": 3,
  "t": "ms",
  "q": "Which uses of PRS require caution?",
  "o": [
   "Individual clinical prediction without calibration",
   "Group-level risk stratification research",
   "Comparing raw scores across ancestries",
   "Ranking within a validated population",
   "Treating high score as diagnosis",
   "Reporting uncertainty"
  ],
  "a": [
   0,
   2,
   4
  ]
 },
 {
  "section": 6,
  "d": 4,
  "t": "mc",
  "q": "With betas [0.18, 0.12, -0.08, 0.25], person 1 dosages [2, 1, 2, 0] and person 2 dosages [0, 2, 0, 1]. Person 2 minus person 1 PRS is:",
  "o": [
   "0.17",
   "0.09",
   "0.47",
   "-0.17"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 4,
  "t": "mc",
  "q": "With betas [0.1, 0.2], person 1 dosages [2, 0] and person 2 dosages [0, 2]. Person 2 minus person 1 PRS is:",
  "o": [
   "0.10",
   "0.20",
   "0.50",
   "-0.20"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 4,
  "t": "mc",
  "q": "With betas [0.25, 0.05, -0.15], person 1 dosages [1, 2, 0] and person 2 dosages [2, 1, 0]. Person 2 minus person 1 PRS is:",
  "o": [
   "0.10",
   "0.50",
   "0.20",
   "-0.20"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 4,
  "t": "mc",
  "q": "Independent SNPs have (freq,beta) [(0.3, 0.18), (0.5, 0.25)]. Total PRS variance sum 2pq beta^2 is about:",
  "o": [
   "0.0224",
   "0.0718",
   "0.0987",
   "0.0449"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 4,
  "t": "mc",
  "q": "Independent SNPs have (freq,beta) [(0.4, 0.12), (0.2, -0.08), (0.5, 0.25)]. Total PRS variance sum 2pq beta^2 is about:",
  "o": [
   "0.0402",
   "0.0201",
   "0.0643",
   "0.0885"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 4,
  "t": "mc",
  "q": "Independent SNPs have (freq,beta) [(0.25, 0.2), (0.35, 0.1)]. Total PRS variance sum 2pq beta^2 is about:",
  "o": [
   "0.0098",
   "0.0196",
   "0.0313",
   "0.0430"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 4,
  "t": "sa",
  "q": "SNP heritability 0.20, twin heritability 0.50. Give SNP heritability as a percent of twin heritability (number only, percent units).",
  "a": 40
 },
 {
  "section": 6,
  "d": 4,
  "t": "sa",
  "q": "Dosages are [2, 0, 1] for betas [0.15, 0.40, -0.10]. Give the PRS sum to two decimal places.",
  "a": 0.2
 },
 {
  "section": 6,
  "d": 4,
  "t": "sa",
  "q": "Name the weighted sum of SNP effects used for polygenic prediction.",
  "a": [
   "polygenic risk score",
   "polygenic score",
   "prs"
  ]
 },
 {
  "section": 6,
  "d": 4,
  "t": "ms",
  "q": "Which are sources of missing heritability?",
  "o": [
   "Common SNP effects already modelled",
   "Rare variants poorly tagged by arrays",
   "Measured phenotypes alone",
   "Gene-environment interplay and heterogeneity",
   "Sample size infinite",
   "Effects in variants not yet discovered"
  ],
  "a": [
   1,
   3,
   5
  ]
 },
 {
  "section": 6,
  "d": 5,
  "t": "mc",
  "q": "Logistic PRS coefficient is 0.4 per standard deviation. The odds ratio per 1 SD, exp(beta), is about:",
  "o": [
   "1.12",
   "0.40",
   "1.49",
   "1.94"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 5,
  "t": "mc",
  "q": "Logistic PRS coefficient is 0.7 per standard deviation. The odds ratio per 1 SD, exp(beta), is about:",
  "o": [
   "1.51",
   "0.70",
   "2.62",
   "2.01"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 5,
  "t": "mc",
  "q": "Logistic PRS coefficient is 0.25 per standard deviation. The odds ratio per 1 SD, exp(beta), is about:",
  "o": [
   "1.28",
   "0.96",
   "0.25",
   "1.67"
  ],
  "a": 0
 },
 {
  "section": 6,
  "d": 5,
  "t": "mc",
  "q": "SNP heritability is 0.25 and twin heritability is 0.6. Tagged SNP heritability is what percent of twin heritability?",
  "o": [
   "25.0",
   "41.7",
   "60.0",
   "62.5"
  ],
  "a": 1
 },
 {
  "section": 6,
  "d": 5,
  "t": "mc",
  "q": "SNP heritability is 0.4 and twin heritability is 0.8. Tagged SNP heritability is what percent of twin heritability?",
  "o": [
   "30.0",
   "80.0",
   "50.0",
   "75.0"
  ],
  "a": 2
 },
 {
  "section": 6,
  "d": 5,
  "t": "mc",
  "q": "SNP heritability is 0.15 and twin heritability is 0.5. Tagged SNP heritability is what percent of twin heritability?",
  "o": [
   "18.0",
   "50.0",
   "45.0",
   "30.0"
  ],
  "a": 3
 },
 {
  "section": 6,
  "d": 5,
  "t": "sa",
  "q": "Name the upward bias of selected discovery effect estimates.",
  "a": [
   "winner's curse",
   "winners curse"
  ]
 },
 {
  "section": 6,
  "d": 5,
  "t": "sa",
  "q": "Name the heritability tagged by genotyped common SNPs.",
  "a": [
   "snp heritability"
  ]
 },
 {
  "section": 6,
  "d": 5,
  "t": "ms",
  "q": "Which statements about standardised PRS are correct?",
  "o": [
   "Standardising removes ancestry differences",
   "SD units guarantee clinical utility",
   "Mean 0 SD 1 in a reference makes units comparable",
   "Odds ratio per SD is exp(beta per SD)",
   "Mean 0 means no genetic risk",
   "Reference population choice affects scaling"
  ],
  "a": [
   2,
   3,
   5
  ]
 },
 {
  "section": 6,
  "d": 5,
  "t": "ms",
  "q": "Which are valid PRS validation steps?",
  "o": [
   "Evaluate in an independent target sample",
   "Fit weights on target outcomes",
   "Report discovery-sample fit only",
   "Assess calibration, not only ranking",
   "Validate in the ancestry of intended use",
   "Call a high score a diagnosis"
  ],
  "a": [
   0,
   3,
   4
  ]
 }
];
window.OPEN_POOL = [
 {
  "section": 1,
  "q": "A cohort of 25000 participants is genotyped at a SNP with minor allele frequency 0.10. Give expected genotype counts under Hardy-Weinberg proportions, state whether a common-variant MAF filter at 0.01 retains the SNP, and compute effective sample size if imputation quality is r2 = 0.80.",
  "maxScore": 10,
  "steps": [
   "Compute allele frequencies p and q",
   "Apply p squared, 2pq and q squared to N",
   "Compare MAF with the 0.01 filter",
   "Multiply N by imputation r2 for effective N"
  ],
  "components": [
   "Allele frequencies",
   "Expected genotype counts",
   "Filter decision",
   "Effective sample size"
  ],
  "criteria": [
   "p = 0.90 and q = 0.10 stated (2 pts)",
   "Counts about 20250, 4500 and 250 in any order (3 pts)",
   "Retained because 0.10 exceeds 0.01 (2 pts)",
   "Effective N about 20000 (3 pts)"
  ],
  "solution": "With minor allele frequency q = 0.10, major frequency p = 0.90. Hardy-Weinberg proportions are p squared = 0.81, 2pq = 0.18 and q squared = 0.01, giving expected counts in 25000 people of about 20250 major homozygotes, 4500 heterozygotes and 250 minor homozygotes. The SNP passes a 0.01 minor-allele-frequency filter because 0.10 is well above the cutoff, so common-variant analysis retains it. Imputation at r2 = 0.80 gives effective sample size 25000 x 0.80 = 20000, a 20 percent discount for genotype uncertainty."
 },
 {
  "section": 1,
  "q": "QC on 50000 samples flags: 1500 samples with call rate below 0.95, one duplicate pair with identical genotypes, and one SNP with extreme heterozygote excess in controls only. State the action for each flag and how many samples remain after the call-rate filter.",
  "maxScore": 10,
  "steps": [
   "Apply the per-sample call-rate rule",
   "Identify and remove one duplicate",
   "Flag the SNP for genotyping-error review",
   "Count samples remaining"
  ],
  "components": [
   "Call-rate handling",
   "Duplicate handling",
   "HWE flag handling",
   "Remaining sample size"
  ],
  "criteria": [
   "1500 low-call samples excluded; 48500 remain (3 pts)",
   "One member of the duplicate pair removed (3 pts)",
   "SNP excluded or reclustered as likely error, not biology (2 pts)",
   "No case-control threshold change proposed (2 pts)"
  ],
  "solution": "Exclude the 1500 samples below the 0.95 call-rate threshold as assay failures, leaving 50000 - 1500 = 48500 samples. Keep only one member of the identical duplicate pair because duplicates double-count one person and falsely inflate association. Extreme heterozygote excess confined to controls at a single SNP is the classic signature of a genotyping or clustering error at that SNP, so the SNP should be excluded or recalled, while Hardy-Weinberg checks elsewhere continue. None of these QC failures is fixed by relaxing the significance threshold."
 },
 {
  "section": 1,
  "q": "An array directly types 650000 tag SNPs and imputation against a reference panel expands testing to 8000000 variants. Compute the expansion factor, state which variants impute poorly, and compute effective sample size for a variant with r2 = 0.30 in 40000 people.",
  "maxScore": 10,
  "steps": [
   "Divide imputed count by typed count",
   "Name poorly imputed variant classes",
   "Multiply N by r2 = 0.30",
   "State the analysis consequence"
  ],
  "components": [
   "Expansion factor",
   "Poorly imputed variants",
   "Effective sample size",
   "Consequence"
  ],
  "criteria": [
   "Expansion factor about 12.3 (3 pts)",
   "Rare or ancestry-mismatched variants named (3 pts)",
   "Effective N about 12000 (2 pts)",
   "Low-r2 variants filtered or downweighted (2 pts)"
  ],
  "solution": "Expansion is 8000000 / 650000 = about 12.3-fold, from typed tags to tested variants. Imputation is poorest for rare variants, especially minor allele frequency below about 0.01, and for ancestries poorly represented in the reference panel, where haplotype matching fails. For r2 = 0.30 in 40000 people, effective sample size is 40000 x 0.30 = 12000, less than one third of the nominal sample. Such weakly imputed variants need filtering or cautious interpretation because their tests have little power and greater error."
 },
 {
  "section": 1,
  "q": "At a null SNP with no true effect, allele frequency is 0.30 in ancestry group X and 0.10 in group Y. Cases are 80 percent X but controls are only 20 percent X. Compute allele frequency in cases and controls and the spurious odds ratio, and name the correction.",
  "maxScore": 10,
  "steps": [
   "Weight frequencies by ancestry mix in cases",
   "Weight frequencies by ancestry mix in controls",
   "Form the allelic odds ratio",
   "Name ancestry correction"
  ],
  "components": [
   "Case frequency",
   "Control frequency",
   "Spurious OR",
   "Correction"
  ],
  "criteria": [
   "Case frequency 0.26 and control frequency 0.14 (3 pts)",
   "Spurious OR about 2.16 at a null SNP (3 pts)",
   "Ancestry mismatch as the cause named (2 pts)",
   "Principal-component or matched-design correction stated (2 pts)"
  ],
  "solution": "Case frequency is 0.80 x 0.30 + 0.20 x 0.10 = 0.26. Control frequency is 0.20 x 0.30 + 0.80 x 0.10 = 0.14. The allelic odds ratio is (0.26 x 0.86) / (0.74 x 0.14) = about 2.16, a large spurious effect at a SNP with no true effect, created purely by different ancestry mixes. Correct by ancestry matching or by including ancestry principal components as covariates, and by checking that genome-wide inflation returns toward 1."
 },
 {
  "section": 2,
  "q": "Allele counts are cases risk 300, ref 1700 and controls risk 500, ref 1500. Compute the odds ratio, log(OR), its standard error, the 95 percent confidence interval and Wald chi-square, and interpret the direction under an additive model.",
  "maxScore": 10,
  "steps": [
   "Form OR from the 2 by 2 table",
   "Take log(OR) and SE from counts",
   "Exponentiate log(OR) plus or minus 1.96 SE",
   "Interpret protective per-allele effect and two copies"
  ],
  "components": [
   "Odds ratio",
   "Log scale and SE",
   "Interval and test",
   "Interpretation"
  ],
  "criteria": [
   "OR about 0.53 (3 pts)",
   "log(OR) about -0.64 and SE about 0.081 (3 pts)",
   "95 percent CI about 0.45 to 0.62; chi-square about 61.4 (2 pts)",
   "Protective interpretation with two-copy OR squared about 0.28 (2 pts)"
  ],
  "solution": "OR = (300 x 1500) / (1700 x 500) = 450000 / 850000 = about 0.53 per risk allele. log(OR) = about -0.64 and SE = sqrt(1/300 + 1/1700 + 1/500 + 1/1500) = about 0.081. The 95 percent interval is exp(-0.64 plus or minus 1.96 x 0.081) = about 0.45 to 0.62. Wald z = -0.64 / 0.081 = about -7.8, chi-square = about 61.4. Values below 1 mark a protective allele: each extra copy multiplies odds by 0.53, and two copies versus none by OR squared = about 0.28."
 },
 {
  "section": 2,
  "q": "Genotype counts for effect allele G are cases AA 500, GA 250, GG 250 and controls AA 600, GA 300, GG 100. Compute odds ratios for GA versus AA and GG versus AA, and decide whether additive, dominant or recessive coding fits best.",
  "maxScore": 10,
  "steps": [
   "Compare GA with AA reference",
   "Compare GG with AA reference",
   "Check additive prediction OR squared",
   "Select the genetic model"
  ],
  "components": [
   "Heterozygote OR",
   "Homozygote OR",
   "Additive check",
   "Model choice"
  ],
  "criteria": [
   "GA versus AA OR = 1.00 (3 pts)",
   "GG versus AA OR = 3.00 (3 pts)",
   "Additive model rejected because 1.00 squared is not 3.00 (2 pts)",
   "Recessive coding conclusion stated (2 pts)"
  ],
  "solution": "GA versus AA odds ratio is (250/500) / (300/600) = 0.50 / 0.50 = 1.00, so one copy does nothing. GG versus AA odds ratio is (250/500) / (100/600) = 0.50 / 0.167 = 3.00, so risk appears only with two copies. An additive model would predict GG effect near 1.00 squared = 1.00, and a dominant model would predict GA near GG, neither of which matches. Recessive coding, comparing GG with GA plus AA combined, fits the pattern best."
 },
 {
  "section": 2,
  "q": "Two cohorts estimate the same quantitative-trait effect: cohort 1 beta = 0.40, SE = 0.10; cohort 2 beta = 0.60, SE = 0.20. Combine them by inverse-variance meta-analysis, give the pooled beta, SE and z, and test heterogeneity.",
  "maxScore": 10,
  "steps": [
   "Convert SEs to weights 1 over SE squared",
   "Weight-average the betas",
   "Compute pooled SE and z",
   "Compute Cochran Q on 1 degree of freedom"
  ],
  "components": [
   "Weights",
   "Pooled effect",
   "Pooled precision",
   "Heterogeneity test"
  ],
  "criteria": [
   "Weights 100 and 25 stated (3 pts)",
   "Pooled beta 0.44 with SE about 0.089 (3 pts)",
   "z about 4.92 so replication strengthens evidence (2 pts)",
   "Q about 0.80, no important heterogeneity (2 pts)"
  ],
  "solution": "Weights are 1 / 0.10 squared = 100 and 1 / 0.20 squared = 25. Pooled beta is (100 x 0.40 + 25 x 0.60) / 125 = 55 / 125 = 0.44. Pooled SE is 1 / sqrt(125) = about 0.089, giving z = 0.44 / 0.089 = about 4.92. Heterogeneity Q = 100 x (0.40 - 0.44) squared + 25 x (0.60 - 0.44) squared = about 0.80 on 1 degree of freedom, entirely compatible with one shared effect. Independent replication plus meta-analysis therefore supports the locus more strongly than either cohort alone."
 },
 {
  "section": 3,
  "q": "A Manhattan tower has lead minus-log10(p) = 9.2 with neighbours at 8.5, 7.8 and 3.0. Convert each to a p-value, judge each against the 7.30 line, and explain why the tower shape does not prove the lead SNP is causal.",
  "maxScore": 10,
  "steps": [
   "Convert minus-log10 values to p",
   "Compare each p with 5x10^-8",
   "Link tower width to linkage disequilibrium",
   "Separate lead SNP from causal claim"
  ],
  "components": [
   "P-value conversions",
   "Threshold judgments",
   "LD tower explanation",
   "Causal caveat"
  ],
  "criteria": [
   "P-values about 6.3x10^-10, 3.2x10^-9, 1.6x10^-8 and 1x10^-3 (3 pts)",
   "First three pass 5x10^-8; 3.0 fails clearly (3 pts)",
   "Correlated neighbours form the tower (2 pts)",
   "Lead SNP is best tag, not proven cause (2 pts)"
  ],
  "solution": "P-values are 10 to the -9.2 = about 6.3x10^-10, 10 to the -8.5 = about 3.2x10^-9, 10 to the -7.8 = about 1.6x10^-8, and 10 to the -3.0 = 1x10^-3. The first three are smaller than 5x10^-8 and clear the 7.30 line, while 3.0 is far below it. Neighbouring variants in linkage disequilibrium with the signal also associate, building the tower. The summit SNP is only the most significant observed tag in this sample; causality requires fine-mapping and functional evidence."
 },
 {
  "section": 3,
  "q": "Median observed chi-square is 0.30 against a null median of 0.455, and the top SNP has chi-square 30.0. Compute lambda_GC, show what genomic control would do, and explain why applying it here is questionable.",
  "maxScore": 10,
  "steps": [
   "Divide median by 0.455",
   "Divide top statistic by lambda",
   "Note the direction of correction",
   "Give valid uses of genomic control"
  ],
  "components": [
   "Lambda calculation",
   "Corrected statistic",
   "Direction problem",
   "Reasoning"
  ],
  "criteria": [
   "lambda_GC about 0.66 (3 pts)",
   "Corrected chi-square about 45.5 (3 pts)",
   "Correction inflates statistics because lambda is below 1 (2 pts)",
   "Deflation investigated, not used to manufacture significance (2 pts)"
  ],
  "solution": "lambda_GC = 0.30 / 0.455 = about 0.66, below 1. Dividing by genomic control gives top chi-square 30.0 / 0.66 = about 45.5, which inflates every statistic and pushes borderline SNPs over the line. Genomic control was designed to deflate inflated statistics, not to amplify statistics that are already deflated. Deflation itself needs diagnosis, such as over-adjustment for ancestry or relatedness, small-sample conservatism, or phenotype handling, because dividing by a number below 1 manufactures significance."
 },
 {
  "section": 3,
  "q": "A QQ plot has 10000 tests. What minus-log10(p) is expected under the null for the 1st, 10th and 100th smallest p-values? Observed values are 6.0, 3.5 and 2.1. Judge calibration.",
  "maxScore": 10,
  "steps": [
   "Use expected p about rank over m plus 1",
   "Convert each to minus-log10",
   "Compare observed with expected",
   "Classify tail versus broad departure"
  ],
  "components": [
   "Expected quantiles",
   "Log conversions",
   "Comparison",
   "Calibration judgment"
  ],
  "criteria": [
   "Expected about 4.0, 3.0 and 2.0 (3 pts)",
   "Observed 6.0 far above expected only at the extreme tail (3 pts)",
   "Middle quantiles near diagonal stated (2 pts)",
   "Tail-only lift verdict with follow-up (2 pts)"
  ],
  "solution": "Under the null the k-th smallest of m p-values is about k / (m + 1). For m = 10000 this gives expected p-values about 1x10^-4, 1x10^-3 and 1x10^-2, i.e. minus-log10 values about 4.0, 3.0 and 2.0. Observed values 3.5 and 2.1 hug the diagonal, so median calibration is good, but 6.0 at the extreme tail lies well above the expected 4.0. That tail-only pattern is consistent with a few true loci standing out from well-behaved nulls, not genome-wide inflation."
 },
 {
  "section": 4,
  "q": "An exome-wide burden scan tests 20000 genes. Derive its Bonferroni threshold at alpha = 0.05 with minus-log10 value, how many false positives p less than 0.05 would give, and why this threshold is less strict than 5x10^-8.",
  "maxScore": 10,
  "steps": [
   "Divide 0.05 by 20000",
   "Convert threshold to minus-log10",
   "Multiply 20000 by 0.05",
   "Contrast test counts with GWAS"
  ],
  "components": [
   "Threshold",
   "Log value",
   "False positives",
   "Contrast"
  ],
  "criteria": [
   "Threshold 2.5x10^-6 (3 pts)",
   "Minus-log10 about 5.60 (3 pts)",
   "About 1000 false positives at p less than 0.05 (2 pts)",
   "Fewer effective tests explain the difference (2 pts)"
  ],
  "solution": "Bonferroni threshold is 0.05 / 20000 = 2.5x10^-6, with minus-log10 = about 5.60. At the uncorrected p less than 0.05 level, 20000 x 0.05 = 1000 false positives are expected under the null, which is why correction is still essential. The bar is less strict than the GWAS 5x10^-8 because 20000 gene-level tests are far fewer than about one million effective common-variant tests; the threshold always scales as alpha over the effective test count."
 },
 {
  "section": 4,
  "q": "A sequencing study in an ancestry with shorter linkage blocks has about 2000000 effective independent tests. Derive its genome-wide threshold and minus-log10 value, the expected false positives at that threshold, and why imputed variant count alone must not set the bar.",
  "maxScore": 10,
  "steps": [
   "Divide 0.05 by 2000000",
   "Convert to minus-log10",
   "Multiply tests by threshold",
   "Explain effective versus nominal count"
  ],
  "components": [
   "Threshold",
   "Log value",
   "Expected false positives",
   "Effective-test reasoning"
  ],
  "criteria": [
   "Threshold 2.5x10^-8 (3 pts)",
   "Minus-log10 about 7.60 (3 pts)",
   "Expected false positives 0.05 genome-wide (2 pts)",
   "LD redundancy caveat correctly applied (2 pts)"
  ],
  "solution": "Threshold is 0.05 / 2000000 = 2.5x10^-8, with minus-log10 = about 7.60, stricter than the standard 7.30 line. Expected false positives at the threshold remain 2000000 x 2.5x10^-8 = 0.05, holding family-wise risk at 5 percent. Shorter LD blocks mean fewer correlated tests are redundant, so the effective independent count rises. Simply counting every imputed variant would still overstate independent tests wherever LD makes neighbours duplicative."
 },
 {
  "section": 4,
  "q": "A locus is discovered with OR = 1.60 selected for passing genome-wide significance, then replicates with OR = 1.20 in an independent sample. Quantify winner curse inflation on the log scale and explain which estimate to trust for prediction and power calculations.",
  "maxScore": 10,
  "steps": [
   "Convert both ORs to log scale",
   "Compute absolute and percent shrinkage",
   "Explain selection conditioning",
   "Choose replication estimate for future use"
  ],
  "components": [
   "Log effects",
   "Inflation quantification",
   "Selection explanation",
   "Use recommendation"
  ],
  "criteria": [
   "Log values about 0.47 and 0.18 (3 pts)",
   "Inflation about 61 percent on the log scale (3 pts)",
   "Conditioning on significance inflates discovery estimates (2 pts)",
   "Replication estimate preferred for prediction and power (2 pts)"
  ],
  "solution": "On the log scale the discovery effect is log(1.60) = about 0.47 and the replication effect is log(1.20) = about 0.18. The discovery log effect overstates the replication value by (0.47 - 0.18) / 0.47 = about 61 percent. This is winner curse: conditioning on crossing a stringent threshold selects lucky upward noise alongside any true effect. The independent replication estimate is not selected that way, so it should be used for polygenic weights and for realistic power calculations, with meta-analysis improving precision further."
 },
 {
  "section": 5,
  "q": "Haplotype counts are AB 100, Ab 400, aB 400, ab 100 (total 1000). Compute P(A), P(B), P(AB), D, D-prime and r2, and state whether a tag SNP still works and in which direction.",
  "maxScore": 10,
  "steps": [
   "Compute allele and haplotype frequencies",
   "Compute D from joint minus product",
   "Rescale D and compute r2",
   "Interpret magnitude and sign"
  ],
  "components": [
   "Frequencies",
   "D calculation",
   "D-prime and r2",
   "Tagging interpretation"
  ],
  "criteria": [
   "P(A)=P(B)=0.50 and P(AB)=0.10 (2 pts)",
   "D = -0.15 and D-prime = -0.60 (3 pts)",
   "r2 = 0.36 (3 pts)",
   "Tag works with flipped effect direction (2 pts)"
  ],
  "solution": "P(A) = (100+400)/1000 = 0.50 and P(B) = (100+400)/1000 = 0.50, while P(AB) = 100/1000 = 0.10. Disequilibrium is D = 0.10 - 0.50 x 0.50 = -0.15. With Dmax magnitude 0.25, D-prime = -0.60. Tagging strength is r2 = (-0.15) squared / (0.50 x 0.50 x 0.50 x 0.50) = 0.36, the same magnitude as the positive case. The negative sign means alleles travel in repulsion, so the tag effect points the opposite way, but correlation magnitude 0.60 still allows proxying."
 },
 {
  "section": 5,
  "q": "A causal variant has chi-square 100. A tag SNP has r2 = 0.25 with it in a sample of 20000. Predict the tag chi-square, judge it against the genome-wide chi-square threshold of about 29.7, and compute the sample size needed on average for the tag to reach chi-square 100.",
  "maxScore": 10,
  "steps": [
   "Multiply causal chi-square by r2",
   "Compare tag value with 29.7",
   "Invert r2 for sample-size multiplier",
   "Multiply 20000 by the factor"
  ],
  "components": [
   "Tag chi-square",
   "Threshold judgment",
   "Sample multiplier",
   "Required sample size"
  ],
  "criteria": [
   "Tag chi-square about 25 (3 pts)",
   "Below 29.7, so likely missed genome-wide (3 pts)",
   "Multiplier 1 over r2 = 4 (2 pts)",
   "About 80000 participants required (2 pts)"
  ],
  "solution": "Tag chi-square is about r2 x causal chi-square = 0.25 x 100 = 25. That falls below the genome-wide chi-square threshold of about 29.7 for p = 5x10^-8, so a decisive causal signal can be missed through a weak tag. Because chi-square scales with sample size, compensating needs a factor 1 / r2 = 1 / 0.25 = 4. The required sample is therefore about 4 x 20000 = 80000 participants, illustrating why tagging quality drives power as surely as sample size."
 },
 {
  "section": 5,
  "q": "At one locus the lead SNP has chi-square 60. Conditioning on it, candidate SNP X falls to chi-square 2.0 while candidate Y remains at chi-square 55. Convert each conditional value to a p-value and minus-log10, and classify X and Y.",
  "maxScore": 10,
  "steps": [
   "Convert lead chi-square 60",
   "Convert X chi-square 2.0",
   "Convert Y chi-square 55",
   "Classify shadow versus independent signal"
  ],
  "components": [
   "Lead conversion",
   "X conversion",
   "Y conversion",
   "Classification"
  ],
  "criteria": [
   "Lead chi-square 60 is about p = 1x10^-14 (3 pts)",
   "X about p = 0.16, signal explained by LD (3 pts)",
   "Y about minus-log10 12.9, still genome-wide (2 pts)",
   "Two-signal conclusion stated (2 pts)"
  ],
  "solution": "Lead chi-square 60 corresponds to p = about 1x10^-14, minus-log10 about 14.0. After conditioning, X at chi-square 2.0 has p = about 0.16, no residual association, so X was a linkage disequilibrium shadow of the lead signal. Candidate Y remains at chi-square 55, p = about 1.2x10^-13, minus-log10 about 12.9, still far beyond genome-wide significance. The locus therefore contains at least two signals: one explained by the lead SNP and an additional independent signal at Y needing separate fine-mapping."
 },
 {
  "section": 5,
  "q": "In 10000 haplotypes, counts are AB 100, Ab 4900, aB 0, ab 5000, where B is rare. Compute P(A), P(B), D, D-prime and r2, and explain why perfect D-prime still gives a useless tag.",
  "maxScore": 10,
  "steps": [
   "Compute allele frequencies",
   "Compute D",
   "Rescale by maximum D",
   "Compute r2 and interpret tagging"
  ],
  "components": [
   "Frequencies",
   "D calculation",
   "D-prime",
   "r2 interpretation"
  ],
  "criteria": [
   "P(A)=0.50 and P(B)=0.01 with P(AB)=0.01 (2 pts)",
   "D = 0.005 (2 pts)",
   "D-prime = 1.00 (3 pts)",
   "r2 about 0.01 explains useless tagging (3 pts)"
  ],
  "solution": "P(A) = (100+4900)/10000 = 0.50, P(B) = 100/10000 = 0.01 and P(AB) = 100/10000 = 0.01. Disequilibrium is D = 0.01 - 0.50 x 0.01 = 0.005, which equals the maximum possible D here, so D-prime = 1.00: B never occurs without A. Tagging strength is instead r2 = 0.005 squared / (0.50 x 0.50 x 0.01 x 0.99) = about 0.01. A common tag almost never carries B, so it captures almost none of the rare variant signal despite perfect D-prime. Rare causal variants need direct sequencing or rare-variant tests."
 },
 {
  "section": 6,
  "q": "Raw polygenic scores in a reference sample have mean 10 and SD 2. A person scores 14 and the score carries OR = 1.50 per SD. Standardise the person, give their percentile, and compute their odds relative to an average scorer.",
  "maxScore": 10,
  "steps": [
   "Subtract mean and divide by SD",
   "Locate z = 2.0 in the normal distribution",
   "Raise per-SD OR to power 2",
   "Interpret percentile versus certainty"
  ],
  "components": [
   "Standardisation",
   "Percentile",
   "Odds ratio",
   "Interpretation"
  ],
  "criteria": [
   "Standardised score z = 2.0 (3 pts)",
   "About 97.7th percentile, top 2.3 percent (3 pts)",
   "Odds ratio 1.50 squared = 2.25 (2 pts)",
   "Elevated odds, not certain disease (2 pts)"
  ],
  "solution": "Standardised score is (14 - 10) / 2 = 2.0 SD above the mean. In a normal reference distribution z = 2.0 sits at about the 97.7th percentile, roughly the top 2.3 percent of scorers. With OR = 1.50 per SD, odds versus an average scorer multiply by 1.50 squared = 2.25. That is a meaningful relative elevation, yet most people at the 98th percentile still remain outcome-free for a typically uncommon disease, so the score stratifies risk without determining destiny."
 },
 {
  "section": 6,
  "q": "Standardised PRS means are 0.5 in cases and 0.0 in controls, with SD 1.0 in both groups. Estimate the AUC, describe the overlap, and state what this implies for individual prediction.",
  "maxScore": 10,
  "steps": [
   "Form mean difference over pooled spread",
   "Convert to AUC via normal model",
   "Visualise overlapping distributions",
   "State probabilistic limit"
  ],
  "components": [
   "Effect size",
   "AUC estimate",
   "Overlap description",
   "Prediction implication"
  ],
  "criteria": [
   "Separation 0.5 SD with AUC about 0.64 (3 pts)",
   "Distributions overlap heavily stated (3 pts)",
   "Ranking better than chance but modest (2 pts)",
   "No deterministic individual verdict (2 pts)"
  ],
  "solution": "The case-control separation is 0.5 SD. Under equal-variance normal distributions, AUC = Phi(0.5 / sqrt(2)) = Phi(0.354) = about 0.64, meaning a random case outscores a random control about 64 percent of the time. The two bell curves nevertheless overlap across most of their range, so many controls outscore many cases. The score therefore carries real but modest discrimination: useful for group stratification and research, far too weak alone to label any individual as destined to develop disease."
 },
 {
  "section": 6,
  "q": "Disease prevalence is 4 percent and a PRS has OR = 1.40 per SD. The top decile averages z = 1.75. Compute the top-decile odds ratio versus average and absolute risk, and state how many per 100 in the top decile remain unaffected.",
  "maxScore": 10,
  "steps": [
   "Raise per-SD OR to power 1.75",
   "Convert prevalence to odds",
   "Multiply odds and convert back to risk",
   "Compute unaffected complement"
  ],
  "components": [
   "Decile odds ratio",
   "Baseline odds",
   "Absolute risk",
   "Unaffected fraction"
  ],
  "criteria": [
   "Odds ratio about 1.80 (3 pts)",
   "Absolute risk about 7.0 percent (3 pts)",
   "About 93 per 100 unaffected (2 pts)",
   "Relative versus absolute risk distinguished (2 pts)"
  ],
  "solution": "Top-decile odds ratio versus average is 1.40 to the power 1.75 = exp(1.75 x log(1.40)) = about 1.80. Baseline odds at 4 percent prevalence are 0.04 / 0.96 = about 0.0417; multiplied by 1.80 gives odds about 0.0751, i.e. absolute risk 0.0751 / 1.0751 = about 7.0 percent. So even in the top decile about 93 per 100 people remain unaffected. An 80 percent relative odds increase sounds dramatic, yet absolute risk moves only from 4 to about 7 percent."
 }
];
