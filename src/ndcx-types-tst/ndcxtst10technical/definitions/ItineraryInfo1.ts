import { ElementManagementPassenger1 } from "./ElementManagementPassenger1";
import { TravelProduct1 } from "./TravelProduct1";
import { ItineraryMessageAction } from "./ItineraryMessageAction";
import { ItineraryReservationInfo } from "./ItineraryReservationInfo";
import { RelatedProduct1 } from "./RelatedProduct1";
import { ElementsIndicators } from "./ElementsIndicators";
import { ReasonForIssuanceCode } from "./ReasonForIssuanceCode";
import { FlightDetail1 } from "./FlightDetail1";
import { CabinDetails } from "./CabinDetails";
import { SelectionDetails1 } from "./SelectionDetails1";
import { SegmentAttribute } from "./SegmentAttribute";
import { CarbonDioxydeInfo } from "./CarbonDioxydeInfo";
import { ItineraryfreeFormText } from "./ItineraryfreeFormText";
import { FreetextData } from "./FreetextData";
import { DistributionMethod2 } from "./DistributionMethod2";
import { HotelProduct } from "./HotelProduct";
import { RateInformations } from "./RateInformations";
import { GeneralOption } from "./GeneralOption";
import { Country } from "./Country";
import { TaxInformation } from "./TaxInformation";
import { CustomerTransactionData } from "./CustomerTransactionData";
import { YieldGroup } from "./YieldGroup";
import { LegInfo } from "./LegInfo";
import { FlixInfo } from "./FlixInfo";
import { DateTimeDetails3 } from "./DateTimeDetails3";
import { LccTypicalData } from "./LccTypicalData";
import { InsuranceInformation } from "./InsuranceInformation";
import { InsuranceDetails } from "./InsuranceDetails";
import { HotelReservationInfo } from "./HotelReservationInfo";
import { TypicalCarData } from "./TypicalCarData";
import { TypicalCruiseData } from "./TypicalCruiseData";
import { RailInfo } from "./RailInfo";
import { Dummy1 } from "./Dummy1";
import { TourInfo } from "./TourInfo";
import { FerryLegInformation } from "./FerryLegInformation";
import { NameError } from "./NameError";
import { ReferenceForRecordLocator } from "./ReferenceForRecordLocator";

/** itineraryInfo */
export interface ItineraryInfo1 {
    /** elementManagementItinerary */
    elementManagementItinerary?: ElementManagementPassenger1;
    /** travelProduct */
    travelProduct?: TravelProduct1;
    /** itineraryMessageAction */
    itineraryMessageAction?: ItineraryMessageAction;
    /** itineraryReservationInfo */
    itineraryReservationInfo?: ItineraryReservationInfo;
    /** relatedProduct */
    relatedProduct?: RelatedProduct1;
    /** elementsIndicators */
    elementsIndicators?: ElementsIndicators;
    /** reasonForIssuanceCode */
    reasonForIssuanceCode?: ReasonForIssuanceCode;
    /** flightDetail */
    flightDetail?: FlightDetail1;
    /** cabinDetails */
    cabinDetails?: CabinDetails;
    /** selectionDetails */
    selectionDetails?: SelectionDetails1;
    /** segmentAttribute */
    segmentAttribute?: SegmentAttribute;
    /** carbonDioxydeInfo */
    carbonDioxydeInfo?: CarbonDioxydeInfo;
    /** itineraryfreeFormText[] */
    itineraryfreeFormText?: Array<ItineraryfreeFormText>;
    /** itineraryFreetext */
    itineraryFreetext?: FreetextData;
    /** distributionMethod */
    distributionMethod?: DistributionMethod2;
    /** hotelProduct */
    hotelProduct?: HotelProduct;
    /** rateInformations */
    rateInformations?: RateInformations;
    /** generalOption[] */
    generalOption?: Array<GeneralOption>;
    /** country */
    country?: Country;
    /** taxInformation[] */
    taxInformation?: Array<TaxInformation>;
    /** customerTransactionData */
    customerTransactionData?: CustomerTransactionData;
    /** yieldGroup */
    yieldGroup?: YieldGroup;
    /** legInfo[] */
    legInfo?: Array<LegInfo>;
    /** flixInfo[] */
    flixInfo?: Array<FlixInfo>;
    /** dateTimeDetails */
    dateTimeDetails?: DateTimeDetails3;
    /** lccTypicalData */
    lccTypicalData?: LccTypicalData;
    /** insuranceInformation[] */
    insuranceInformation?: Array<InsuranceInformation>;
    /** insuranceDetails */
    insuranceDetails?: InsuranceDetails;
    /** hotelReservationInfo */
    hotelReservationInfo?: HotelReservationInfo;
    /** typicalCarData */
    typicalCarData?: TypicalCarData;
    /** typicalCruiseData */
    typicalCruiseData?: TypicalCruiseData;
    /** railInfo */
    railInfo?: RailInfo;
    /** markerRailTour */
    markerRailTour?: Dummy1;
    /** tourInfo */
    tourInfo?: TourInfo;
    /** ferryLegInformation */
    ferryLegInformation?: FerryLegInformation;
    /** errorInfo */
    errorInfo?: NameError;
    /** referenceForSegment */
    referenceForSegment?: ReferenceForRecordLocator;
}
