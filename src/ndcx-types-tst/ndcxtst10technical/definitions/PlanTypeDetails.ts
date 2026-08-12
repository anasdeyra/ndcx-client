import { PlanType } from "./PlanType";
import { ExtraPremium } from "./ExtraPremium";

/** planTypeDetails */
export interface PlanTypeDetails {
    /** planType */
    planType?: PlanType;
    /** travelValue */
    travelValue?: ExtraPremium;
}
