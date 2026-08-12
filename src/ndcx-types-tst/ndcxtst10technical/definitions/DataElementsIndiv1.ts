import { ElementManagementData } from "./ElementManagementData";
import { PnrSecurity1 } from "./PnrSecurity1";
import { Accounting1 } from "./Accounting1";
import { MiscellaneousRemarks } from "./MiscellaneousRemarks";
import { ExtendedRemark1 } from "./ExtendedRemark1";
import { ServiceRequest1 } from "./ServiceRequest1";
import { SeatPaxInfo } from "./SeatPaxInfo";
import { ReasonForIssuanceCode1 } from "./ReasonForIssuanceCode1";
import { RailSeatPreferences1 } from "./RailSeatPreferences1";
import { Citypair } from "./Citypair";
import { RailSeatDetails } from "./RailSeatDetails";
import { DateAndTimeInformation1 } from "./DateAndTimeInformation1";
import { FrequentFlyerInformationGroup } from "./FrequentFlyerInformationGroup";
import { TicketElement1 } from "./TicketElement1";
import { ReferencedRecord } from "./ReferencedRecord";
import { OptionElement1 } from "./OptionElement1";
import { FreetextData } from "./FreetextData";
import { StructuredAddress1 } from "./StructuredAddress1";
import { InsuranceMonetaryInformation } from "./InsuranceMonetaryInformation";
import { NameError } from "./NameError";
import { McoRecord } from "./McoRecord";
import { TotalPrice } from "./TotalPrice";
import { OpenSegment } from "./OpenSegment";
import { EltPosDetails } from "./EltPosDetails";
import { AccessLevel1 } from "./AccessLevel1";
import { ReferenceForDataElement } from "./ReferenceForDataElement";
import { StructuredFop } from "./StructuredFop";
import { SsrPackageInformation } from "./SsrPackageInformation";

/** dataElementsIndiv */
export interface DataElementsIndiv1 {
    /** elementManagementData */
    elementManagementData?: ElementManagementData;
    /** pnrSecurity */
    pnrSecurity?: PnrSecurity1;
    /** accounting */
    accounting?: Accounting1;
    /** miscellaneousRemarks */
    miscellaneousRemarks?: MiscellaneousRemarks;
    /** extendedRemark */
    extendedRemark?: ExtendedRemark1;
    /** serviceRequest */
    serviceRequest?: ServiceRequest1;
    /** seatPaxInfo[] */
    seatPaxInfo?: Array<SeatPaxInfo>;
    /** reasonForIssuanceCode */
    reasonForIssuanceCode?: ReasonForIssuanceCode1;
    /** railSeatPreferences */
    railSeatPreferences?: RailSeatPreferences1;
    /** cityPair */
    cityPair?: Citypair;
    /** railSeatDetails[] */
    railSeatDetails?: Array<RailSeatDetails>;
    /** dateAndTimeInformation */
    dateAndTimeInformation?: DateAndTimeInformation1;
    /** frequentFlyerInformationGroup */
    frequentFlyerInformationGroup?: FrequentFlyerInformationGroup;
    /** ticketElement */
    ticketElement?: TicketElement1;
    /** referencedRecord */
    referencedRecord?: ReferencedRecord;
    /** optionElement */
    optionElement?: OptionElement1;
    /** otherDataFreetext[] */
    otherDataFreetext?: Array<FreetextData>;
    /** structuredAddress */
    structuredAddress?: StructuredAddress1;
    /** monetaryInformation[] */
    monetaryInformation?: Array<InsuranceMonetaryInformation>;
    /** elementErrorInformation */
    elementErrorInformation?: NameError;
    /** mcoRecord */
    mcoRecord?: McoRecord;
    /** totalPrice */
    totalPrice?: TotalPrice;
    /** elementsIndicators[] */
    elementsIndicators?: Array<OpenSegment>;
    /** eltPosDetails */
    eltPosDetails?: EltPosDetails;
    /** accessLevel[] */
    accessLevel?: Array<AccessLevel1>;
    /** referenceForDataElement */
    referenceForDataElement?: ReferenceForDataElement;
    /** structuredFop[] */
    structuredFop?: Array<StructuredFop>;
    /** ssrPackageInformation[] */
    ssrPackageInformation?: Array<SsrPackageInformation>;
}
