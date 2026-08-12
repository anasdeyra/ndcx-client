import { ReplyStatus } from "./ReplyStatus";
import { CarbonEmissionBySourceDetails1 } from "./CarbonEmissionBySourceDetails1";
import { ErrorMessage } from "./ErrorMessage";
import { ConversionRate1 } from "./ConversionRate1";
import { SolutionFamily1 } from "./SolutionFamily1";
import { FamilyInformation2 } from "./FamilyInformation2";
import { AmountInfoForAllPax } from "./AmountInfoForAllPax";
import { AmountInfoPerPax } from "./AmountInfoPerPax";
import { FeeDetails1 } from "./FeeDetails1";
import { BucketInfo1 } from "./BucketInfo1";
import { ThemeIdText } from "./ThemeIdText";
import { Dictionary } from "./Dictionary";
import { AdditionalInfo } from "./AdditionalInfo";
import { CompanyIdText } from "./CompanyIdText";
import { OfficeIdDetails1 } from "./OfficeIdDetails1";
import { ProgramDetails } from "./ProgramDetails";
import { MilesAccrual } from "./MilesAccrual";
import { InitialEmdInfo } from "./InitialEmdInfo";
import { EmdRecommendation } from "./EmdRecommendation";
import { FlightIndex } from "./FlightIndex";
import { Recommendation } from "./Recommendation";
import { OtherSolutions } from "./OtherSolutions";
import { WarningInfo } from "./WarningInfo";
import { GlobalInformation } from "./GlobalInformation";
import { ServiceFeesGrp } from "./ServiceFeesGrp";
import { MultiDimensionRef } from "./MultiDimensionRef";
import { Value } from "./Value";
import { MnrGrp } from "./MnrGrp";
import { OffersGroup } from "./OffersGroup";
import { VirtualInterlining } from "./VirtualInterlining";
import { AmenitiesGroup } from "./AmenitiesGroup";

/** Fare_MasterPricerTravelBoardSearchReply */
export interface FareMasterPricerTravelBoardSearchReply {
    /** replyStatus */
    replyStatus?: ReplyStatus;
    /** carbonEmissionBySourceDetails */
    carbonEmissionBySourceDetails?: CarbonEmissionBySourceDetails1;
    /** errorMessage */
    errorMessage?: ErrorMessage;
    /** conversionRate */
    conversionRate?: ConversionRate1;
    /** solutionFamily[] */
    solutionFamily?: Array<SolutionFamily1>;
    /** familyInformation[] */
    familyInformation?: Array<FamilyInformation2>;
    /** amountInfoForAllPax */
    amountInfoForAllPax?: AmountInfoForAllPax;
    /** amountInfoPerPax[] */
    amountInfoPerPax?: Array<AmountInfoPerPax>;
    /** feeDetails[] */
    feeDetails?: Array<FeeDetails1>;
    /** bucketInfo[] */
    bucketInfo?: Array<BucketInfo1>;
    /** themeIdText[] */
    themeIdText?: Array<ThemeIdText>;
    /** dictionary[] */
    dictionary?: Array<Dictionary>;
    /** additionalInfo[] */
    additionalInfo?: Array<AdditionalInfo>;
    /** companyIdText[] */
    companyIdText?: Array<CompanyIdText>;
    /** officeIdDetails[] */
    officeIdDetails?: Array<OfficeIdDetails1>;
    /** programDetails[] */
    programDetails?: Array<ProgramDetails>;
    /** milesAccrual[] */
    milesAccrual?: Array<MilesAccrual>;
    /** initialEMDInfo[] */
    initialEMDInfo?: Array<InitialEmdInfo>;
    /** emdRecommendation[] */
    emdRecommendation?: Array<EmdRecommendation>;
    /** flightIndex[] */
    flightIndex?: Array<FlightIndex>;
    /** recommendation[] */
    recommendation?: Array<Recommendation>;
    /** otherSolutions[] */
    otherSolutions?: Array<OtherSolutions>;
    /** warningInfo[] */
    warningInfo?: Array<WarningInfo>;
    /** globalInformation[] */
    globalInformation?: Array<GlobalInformation>;
    /** serviceFeesGrp[] */
    serviceFeesGrp?: Array<ServiceFeesGrp>;
    /** multiDimensionRef[] */
    multiDimensionRef?: Array<MultiDimensionRef>;
    /** value[] */
    value?: Array<Value>;
    /** mnrGrp */
    mnrGrp?: MnrGrp;
    /** offersGroup[] */
    offersGroup?: Array<OffersGroup>;
    /** virtualInterlining[] */
    virtualInterlining?: Array<VirtualInterlining>;
    /** amenitiesGroup */
    amenitiesGroup?: AmenitiesGroup;
}
