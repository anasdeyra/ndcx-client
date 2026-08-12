import { PolicyDetails } from "./PolicyDetails";
import { CoverageInfo } from "./CoverageInfo";
import { CoveredPassenger } from "./CoveredPassenger";
import { CoverageDates } from "./CoverageDates";
import { SubscriptionDetails } from "./SubscriptionDetails";
import { AgentReferenceDetails } from "./AgentReferenceDetails";

/** coverageDetails */
export interface CoverageDetails {
    /** policyDetails */
    policyDetails?: PolicyDetails;
    /** coverageInfo[] */
    coverageInfo?: Array<CoverageInfo>;
    /** coveredPassenger[] */
    coveredPassenger?: Array<CoveredPassenger>;
    /** coverageDates */
    coverageDates?: CoverageDates;
    /** subscriptionDetails */
    subscriptionDetails?: SubscriptionDetails;
    /** agentReferenceDetails */
    agentReferenceDetails?: AgentReferenceDetails;
}
