/**
 * Operations for NDCX_PDT_Travel_Management_1.14_4.0.wsdl (9 ops).
 * Each entry: [wrapperMethodName, inputTypeName, replyTypeName]
 *
 * The reply type for OrderChange/Create/Pay/Retrieve all derive from
 * AMA_TravelOrderViewRS, which wsdl-tsclient deduplicated into 4 separate
 * AmaTravelOrderViewRs{,1,2,3} classes based on import order.
 */
module.exports = [
  ["travelOfferPrice", "AmaTravelOfferPriceRq", "AmaTravelOfferPriceRs"],
  ["travelOrderCancel", "AmaTravelOrderCancelRq", "AmaTravelOrderCancelRs"],
  ["travelOrderChange", "AmaTravelOrderChangeRq", "AmaTravelOrderViewRs"],
  ["travelOrderCreate", "AmaTravelOrderCreateRq", "AmaTravelOrderViewRs1"],
  ["travelOrderPay", "AmaTravelOrderPayRq", "AmaTravelOrderViewRs2"],
  ["travelOrderReshop", "AmaTravelOrderReshopRq", "AmaTravelOrderReshopRs"],
  ["travelOrderRetrieve", "AmaTravelOrderRetrieveRq", "AmaTravelOrderViewRs3"],
  ["travelSeatAvailability", "AmaTravelSeatAvailabilityRq", "AmaTravelSeatAvailabilityRs"],
  ["travelServiceList", "AmaTravelServiceListRq", "AmaTravelServiceListRs"],
];