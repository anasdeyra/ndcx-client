import { ItemNumber } from "./ItemNumber";
import { EmdError1 } from "./EmdError1";
import { ErrorMessageText } from "./ErrorMessageText";
import { SgtRef } from "./SgtRef";
import { RecPriceInfo } from "./RecPriceInfo";
import { MiniRule } from "./MiniRule";
import { SegmentFlightRef } from "./SegmentFlightRef";
import { RecommandationSegmentsFareDetails } from "./RecommandationSegmentsFareDetails";
import { PaxFareProduct } from "./PaxFareProduct";
import { SpecificRecDetails } from "./SpecificRecDetails";
import { DistributionMethod1 } from "./DistributionMethod1";

/** recommendation */
export interface Recommendation {
    /** itemNumber */
    itemNumber?: ItemNumber;
    /** emdError */
    emdError?: EmdError1;
    /** warningMessage[] */
    warningMessage?: Array<ErrorMessageText>;
    /** fareFamilyRef */
    fareFamilyRef?: SgtRef;
    /** recPriceInfo */
    recPriceInfo?: RecPriceInfo;
    /** miniRule[] */
    miniRule?: Array<MiniRule>;
    /** segmentFlightRef[] */
    segmentFlightRef?: Array<SegmentFlightRef>;
    /** recommandationSegmentsFareDetails[] */
    recommandationSegmentsFareDetails?: Array<RecommandationSegmentsFareDetails>;
    /** paxFareProduct[] */
    paxFareProduct?: Array<PaxFareProduct>;
    /** specificRecDetails[] */
    specificRecDetails?: Array<SpecificRecDetails>;
    /** distributionMethod */
    distributionMethod?: DistributionMethod1;
}
