import { NumberOfUnit } from "./NumberOfUnit";
import { GlobalOptions } from "./GlobalOptions";
import { PaxReference } from "./PaxReference";
import { PassengerRange } from "./PassengerRange";
import { CustomerRef } from "./CustomerRef";
import { SearchOptions } from "./SearchOptions";
import { CarbonEmissionBySourceDetails } from "./CarbonEmissionBySourceDetails";
import { FormOfPaymentByPassenger } from "./FormOfPaymentByPassenger";
import { SolutionFamily } from "./SolutionFamily";
import { PassengerInfoGrp } from "./PassengerInfoGrp";
import { FareFamilies } from "./FareFamilies";
import { FareOptions } from "./FareOptions";
import { PriceToBeat } from "./PriceToBeat";
import { TaxInfo } from "./TaxInfo";
import { TravelFlightInfo } from "./TravelFlightInfo";
import { ValueSearch } from "./ValueSearch";
import { Buckets } from "./Buckets";
import { Itinerary } from "./Itinerary";
import { ItineraryGroup } from "./ItineraryGroup";
import { TicketChangeInfo } from "./TicketChangeInfo";
import { CombinationFareFamilies } from "./CombinationFareFamilies";
import { FeeOption } from "./FeeOption";
import { Stakeholder } from "./Stakeholder";
import { OfficeIdDetails } from "./OfficeIdDetails";
import { NdcQueryParameters } from "./NdcQueryParameters";

/** Fare_MasterPricerTravelBoardSearch */
export interface FareMasterPricerTravelBoardSearch {
    /** numberOfUnit */
    numberOfUnit?: NumberOfUnit;
    /** globalOptions */
    globalOptions?: GlobalOptions;
    /** paxReference[] */
    paxReference?: Array<PaxReference>;
    /** passengerRange */
    passengerRange?: PassengerRange;
    /** customerRef */
    customerRef?: CustomerRef;
    /** searchOptions[] */
    searchOptions?: Array<SearchOptions>;
    /** carbonEmissionBySourceDetails */
    carbonEmissionBySourceDetails?: CarbonEmissionBySourceDetails;
    /** formOfPaymentByPassenger[] */
    formOfPaymentByPassenger?: Array<FormOfPaymentByPassenger>;
    /** solutionFamily[] */
    solutionFamily?: Array<SolutionFamily>;
    /** passengerInfoGrp[] */
    passengerInfoGrp?: Array<PassengerInfoGrp>;
    /** fareFamilies[] */
    fareFamilies?: Array<FareFamilies>;
    /** fareOptions */
    fareOptions?: FareOptions;
    /** priceToBeat */
    priceToBeat?: PriceToBeat;
    /** taxInfo[] */
    taxInfo?: Array<TaxInfo>;
    /** travelFlightInfo */
    travelFlightInfo?: TravelFlightInfo;
    /** valueSearch[] */
    valueSearch?: Array<ValueSearch>;
    /** buckets[] */
    buckets?: Array<Buckets>;
    /** itinerary[] */
    itinerary?: Array<Itinerary>;
    /** itineraryGroup[] */
    itineraryGroup?: Array<ItineraryGroup>;
    /** ticketChangeInfo */
    ticketChangeInfo?: TicketChangeInfo;
    /** combinationFareFamilies[] */
    combinationFareFamilies?: Array<CombinationFareFamilies>;
    /** feeOption[] */
    feeOption?: Array<FeeOption>;
    /** stakeholder[] */
    stakeholder?: Array<Stakeholder>;
    /** officeIdDetails[] */
    officeIdDetails?: Array<OfficeIdDetails>;
    /** ndcQueryParameters */
    ndcQueryParameters?: NdcQueryParameters;
}
