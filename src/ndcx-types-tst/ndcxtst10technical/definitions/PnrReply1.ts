import { GeneralErrorInfo } from "./GeneralErrorInfo";
import { PnrHeader } from "./PnrHeader";
import { SecurityInformation } from "./SecurityInformation";
import { QueueInformations } from "./QueueInformations";
import { NumberOfUnits } from "./NumberOfUnits";
import { PnrType } from "./PnrType";
import { FreetextData } from "./FreetextData";
import { PnrHeaderTag } from "./PnrHeaderTag";
import { FreeFormText } from "./FreeFormText";
import { HistoryData } from "./HistoryData";
import { SbrPosDetails } from "./SbrPosDetails";
import { TechnicalData } from "./TechnicalData";
import { TravellerInfo1 } from "./TravellerInfo1";
import { OriginDestinationDetails1 } from "./OriginDestinationDetails1";
import { SegmentGroupingInfo } from "./SegmentGroupingInfo";
import { DataElementsMaster1 } from "./DataElementsMaster1";
import { TstData } from "./TstData";
import { PricingRecordGroup } from "./PricingRecordGroup";
import { DcsData } from "./DcsData";

/** PNR_Reply */
export interface PnrReply1 {
    /** generalErrorInfo[] */
    generalErrorInfo?: Array<GeneralErrorInfo>;
    /** pnrHeader[] */
    pnrHeader?: Array<PnrHeader>;
    /** securityInformation */
    securityInformation?: SecurityInformation;
    /** queueInformations */
    queueInformations?: QueueInformations;
    /** numberOfUnits */
    numberOfUnits?: NumberOfUnits;
    /** pnrType */
    pnrType?: PnrType;
    /** freetextData[] */
    freetextData?: Array<FreetextData>;
    /** pnrHeaderTag */
    pnrHeaderTag?: PnrHeaderTag;
    /** freeFormText[] */
    freeFormText?: Array<FreeFormText>;
    /** historyData[] */
    historyData?: Array<HistoryData>;
    /** sbrPOSDetails */
    sbrPOSDetails?: SbrPosDetails;
    /** sbrCreationPosDetails */
    sbrCreationPosDetails?: SbrPosDetails;
    /** sbrUpdatorPosDetails */
    sbrUpdatorPosDetails?: SbrPosDetails;
    /** technicalData */
    technicalData?: TechnicalData;
    /** travellerInfo[] */
    travellerInfo?: Array<TravellerInfo1>;
    /** originDestinationDetails[] */
    originDestinationDetails?: Array<OriginDestinationDetails1>;
    /** segmentGroupingInfo[] */
    segmentGroupingInfo?: Array<SegmentGroupingInfo>;
    /** dataElementsMaster */
    dataElementsMaster?: DataElementsMaster1;
    /** tstData[] */
    tstData?: Array<TstData>;
    /** pricingRecordGroup */
    pricingRecordGroup?: PricingRecordGroup;
    /** dcsData */
    dcsData?: DcsData;
}
