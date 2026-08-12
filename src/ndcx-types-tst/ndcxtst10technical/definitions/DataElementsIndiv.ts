import { ElementManagementPassenger } from "./ElementManagementPassenger";
import { PnrSecurity } from "./PnrSecurity";
import { Accounting } from "./Accounting";
import { MiscellaneousRemark } from "./MiscellaneousRemark";
import { ExtendedRemark } from "./ExtendedRemark";
import { ServiceRequest } from "./ServiceRequest";
import { DateAndTimeInformation } from "./DateAndTimeInformation";
import { TourCode } from "./TourCode";
import { TicketElement } from "./TicketElement";
import { FreetextItinerary } from "./FreetextItinerary";
import { StructuredAddress } from "./StructuredAddress";
import { OptionElement } from "./OptionElement";
import { Printer } from "./Printer";
import { SeatGroup } from "./SeatGroup";
import { FareElement } from "./FareElement";
import { FareDiscount } from "./FareDiscount";
import { ManualFareDocument } from "./ManualFareDocument";
import { Commission } from "./Commission";
import { OriginalIssue } from "./OriginalIssue";
import { FormOfPayment } from "./FormOfPayment";
import { FopExtension } from "./FopExtension";
import { ServiceDetails1 } from "./ServiceDetails1";
import { FrequentTravellerVerification } from "./FrequentTravellerVerification";
import { TicketingCarrier } from "./TicketingCarrier";
import { FarePrintOverride } from "./FarePrintOverride";
import { FrequentTravellerData } from "./FrequentTravellerData";
import { AccessLevel } from "./AccessLevel";
import { ReferenceForSegment } from "./ReferenceForSegment";

/** dataElementsIndiv */
export interface DataElementsIndiv {
    /** elementManagementData */
    elementManagementData?: ElementManagementPassenger;
    /** pnrSecurity */
    pnrSecurity?: PnrSecurity;
    /** accounting */
    accounting?: Accounting;
    /** miscellaneousRemark */
    miscellaneousRemark?: MiscellaneousRemark;
    /** extendedRemark */
    extendedRemark?: ExtendedRemark;
    /** serviceRequest */
    serviceRequest?: ServiceRequest;
    /** dateAndTimeInformation */
    dateAndTimeInformation?: DateAndTimeInformation;
    /** tourCode */
    tourCode?: TourCode;
    /** ticketElement */
    ticketElement?: TicketElement;
    /** freetextData */
    freetextData?: FreetextItinerary;
    /** structuredAddress */
    structuredAddress?: StructuredAddress;
    /** optionElement */
    optionElement?: OptionElement;
    /** printer */
    printer?: Printer;
    /** seatGroup */
    seatGroup?: SeatGroup;
    /** fareElement */
    fareElement?: FareElement;
    /** fareDiscount */
    fareDiscount?: FareDiscount;
    /** manualFareDocument */
    manualFareDocument?: ManualFareDocument;
    /** commission */
    commission?: Commission;
    /** originalIssue */
    originalIssue?: OriginalIssue;
    /** formOfPayment */
    formOfPayment?: FormOfPayment;
    /** fopExtension[] */
    fopExtension?: Array<FopExtension>;
    /** serviceDetails[] */
    serviceDetails?: Array<ServiceDetails1>;
    /** frequentTravellerVerification */
    frequentTravellerVerification?: FrequentTravellerVerification;
    /** ticketingCarrier */
    ticketingCarrier?: TicketingCarrier;
    /** farePrintOverride */
    farePrintOverride?: FarePrintOverride;
    /** frequentTravellerData */
    frequentTravellerData?: FrequentTravellerData;
    /** accessLevel */
    accessLevel?: AccessLevel;
    /** referenceForDataElement */
    referenceForDataElement?: ReferenceForSegment;
}
