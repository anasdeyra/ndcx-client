import { BaggageAllowanceList } from "./BaggageAllowanceList";
import { BaggageDisclosureList } from "./BaggageDisclosureList";
import { ContactInfoList } from "./ContactInfoList";
import { ContentSource } from "./ContentSource";
import { FareList } from "./FareList";
import { InstructionsList } from "./InstructionsList";
import { MediaList } from "./MediaList";
import { OriginDestList } from "./OriginDestList";
import { PaxJourneyList } from "./PaxJourneyList";
import { PaxList } from "./PaxList";
import { PaxSegmentList } from "./PaxSegmentList";
import { PriceClassList } from "./PriceClassList";
import { SeatProfileList } from "./SeatProfileList";
import { ServiceDefinitionList } from "./ServiceDefinitionList";
import { TermsList } from "./TermsList";

/**
 * DataLists
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DataLists {
    /** BaggageAllowanceList */
    BaggageAllowanceList?: BaggageAllowanceList;
    /** BaggageDisclosureList */
    BaggageDisclosureList?: BaggageDisclosureList;
    /** ContactInfoList */
    ContactInfoList?: ContactInfoList;
    /** ContentSource */
    ContentSource?: ContentSource;
    /** FareList */
    FareList?: FareList;
    /** InstructionsList */
    InstructionsList?: InstructionsList;
    /** MediaList */
    MediaList?: MediaList;
    /** OriginDestList */
    OriginDestList?: OriginDestList;
    /** PaxJourneyList */
    PaxJourneyList?: PaxJourneyList;
    /** PaxList */
    PaxList?: PaxList;
    /** PaxSegmentList */
    PaxSegmentList?: PaxSegmentList;
    /** PriceClassList */
    PriceClassList?: PriceClassList;
    /** SeatProfileList */
    SeatProfileList?: SeatProfileList;
    /** ServiceDefinitionList */
    ServiceDefinitionList?: ServiceDefinitionList;
    /** TermsList */
    TermsList?: TermsList;
}
