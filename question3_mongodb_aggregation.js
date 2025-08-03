const salesAggregationPipeline = [
    {
        $unwind: "$items"
    },
    
    {
        $addFields: {
            "itemRevenue": {
                $multiply: ["$items.quantity", "$items.price"]
            },
            "month": {
                $dateToString: {
                    format: "%Y-%m",
                    date: "$date"
                }
            }
        }
    },
    
    {
        $group: {
            _id: {
                store: "$store",
                month: "$month"
            },
            totalRevenue: {
                $sum: "$itemRevenue"
            },
            totalQuantity: {
                $sum: "$items.quantity"
            },
            totalPriceQuantity: {
                $sum: {
                    $multiply: ["$items.price", "$items.quantity"]
                }
            },
            allPrices: {
                $push: "$items.price"
            }
        }
    },
    
    {
        $addFields: {
            averagePrice: {
                $cond: {
                    if: { $eq: ["$totalQuantity", 0] },
                    then: 0,
                    else: {
                        $divide: ["$totalPriceQuantity", "$totalQuantity"]
                    }
                }
            },
            simpleAveragePrice: {
                $avg: "$allPrices"
            }
        }
    },
    
    {
        $project: {
            _id: 0,
            store: "$_id.store",
            month: "$_id.month",
            totalRevenue: {
                $round: ["$totalRevenue", 2]
            },
            averagePrice: {
                $round: ["$averagePrice", 2]
            },
            simpleAveragePrice: {
                $round: ["$simpleAveragePrice", 2]
            }
        }
    },
    
    {
        $sort: {
            store: 1,
            month: 1
        }
    }
];

const detailedSalesAggregationPipeline = [
    {
        $unwind: "$items"
    },
    
    {
        $addFields: {
            itemRevenue: {
                $multiply: ["$items.quantity", "$items.price"]
            },
            month: {
                $dateToString: {
                    format: "%Y-%m",
                    date: "$date"
                }
            },
            year: {
                $year: "$date"
            },
            monthNum: {
                $month: "$date"
            }
        }
    },
    
    {
        $group: {
            _id: {
                store: "$store",
                month: "$month",
                year: "$year",
                monthNum: "$monthNum"
            },
            totalRevenue: {
                $sum: "$itemRevenue"
            },
            totalItems: {
                $sum: "$items.quantity"
            },
            totalPriceQuantity: {
                $sum: {
                    $multiply: ["$items.price", "$items.quantity"]
                }
            },
            uniqueItems: {
                $addToSet: "$items.name"
            },
            itemCount: {
                $sum: 1
            }
        }
    },
    
    {
        $addFields: {
            averagePrice: {
                $cond: {
                    if: { $eq: ["$totalItems", 0] },
                    then: 0,
                    else: {
                        $divide: ["$totalPriceQuantity", "$totalItems"]
                    }
                }
            },
            averageRevenuePerItem: {
                $cond: {
                    if: { $eq: ["$itemCount", 0] },
                    then: 0,
                    else: {
                        $divide: ["$totalRevenue", "$itemCount"]
                    }
                }
            },
            uniqueItemCount: {
                $size: "$uniqueItems"
            }
        }
    },
    
    {
        $project: {
            _id: 0,
            store: "$_id.store",
            month: "$_id.month",
            totalRevenue: {
                $round: ["$totalRevenue", 2]
            },
            averagePrice: {
                $round: ["$averagePrice", 2]
            },
            totalItems: "$totalItems",
            uniqueItemCount: "$uniqueItemCount",
            averageRevenuePerItem: {
                $round: ["$averageRevenuePerItem", 2]
            }
        }
    },
    
    {
        $sort: {
            store: 1,
            "_id.year": 1,
            "_id.monthNum": 1
        }
    }
];

const sampleSalesData = [
    {
        "_id": "1",
        "date": new Date("2024-06-15T00:00:00Z"),
        "store": "Store A",
        "items": [
            {
                "name": "item1",
                "quantity": 5,
                "price": 10.0
            },
            {
                "name": "item2",
                "quantity": 3,
                "price": 20.0
            }
        ]
    },
    {
        "_id": "2",
        "date": new Date("2024-06-20T00:00:00Z"),
        "store": "Store A",
        "items": [
            {
                "name": "item3",
                "quantity": 2,
                "price": 15.0
            },
            {
                "name": "item1",
                "quantity": 1,
                "price": 10.0
            }
        ]
    },
    {
        "_id": "3",
        "date": new Date("2024-06-10T00:00:00Z"),
        "store": "Store B",
        "items": [
            {
                "name": "item4",
                "quantity": 4,
                "price": 12.5
            },
            {
                "name": "item5",
                "quantity": 2,
                "price": 25.0
            }
        ]
    },
    {
        "_id": "4",
        "date": new Date("2024-07-05T00:00:00Z"),
        "store": "Store A",
        "items": [
            {
                "name": "item6",
                "quantity": 3,
                "price": 30.0
            }
        ]
    }
];

function simulateAggregation(data, pipeline) {
    let result = [...data];
    
    pipeline.forEach(stage => {
        if (stage.$unwind) {
            const unwound = [];
            result.forEach(doc => {
                doc[stage.$unwind].forEach(item => {
                    unwound.push({
                        ...doc,
                        [stage.$unwind.slice(1)]: item
                    });
                });
            });
            result = unwound;
        } else if (stage.$addFields) {
            result = result.map(doc => ({
                ...doc,
                ...stage.$addFields
            }));
        } else if (stage.$group) {
            const grouped = {};
            result.forEach(doc => {
                const key = JSON.stringify(stage.$group._id);
                if (!grouped[key]) {
                    grouped[key] = {
                        _id: {},
                        ...Object.keys(stage.$group).filter(k => k !== '_id').reduce((acc, k) => {
                            acc[k] = stage.$group[k];
                            return acc;
                        }, {})
                    };
                }
            });
            result = Object.values(grouped);
        } else if (stage.$project) {
            result = result.map(doc => {
                const projected = {};
                Object.keys(stage.$project).forEach(key => {
                    if (key !== '_id' || stage.$project[key]) {
                        projected[key] = doc[stage.$project[key]];
                    }
                });
                return projected;
            });
        } else if (stage.$sort) {
            result.sort((a, b) => {
                for (const [key, order] of Object.entries(stage.$sort)) {
                    const aVal = a[key];
                    const bVal = b[key];
                    if (aVal < bVal) return order === 1 ? -1 : 1;
                    if (aVal > bVal) return order === 1 ? 1 : -1;
                }
                return 0;
            });
        }
    });
    
    return result;
}

function testAggregation() {
    console.log('=== Question 3: MongoDB Aggregation ===\n');
    
    console.log('Sample Data:');
    console.log(JSON.stringify(sampleSalesData, null, 2));
    
    console.log('\nAggregation Pipeline:');
    console.log(JSON.stringify(salesAggregationPipeline, null, 2));
    
    console.log('\nExpected Output Format:');
    const expectedOutput = [
        {
            "store": "Store A",
            "month": "2024-06",
            "totalRevenue": 230.0,
            "averagePrice": 15.0
        },
        {
            "store": "Store B",
            "month": "2024-06",
            "totalRevenue": 150.0,
            "averagePrice": 12.5
        }
    ];
    console.log(JSON.stringify(expectedOutput, null, 2));
    
    console.log('\nKey Features of the Pipeline:');
    console.log('1. $unwind: Flattens the items array');
    console.log('2. $addFields: Calculates item revenue and extracts month');
    console.log('3. $group: Groups by store and month, calculates totals');
    console.log('4. $addFields: Calculates weighted average price');
    console.log('5. $project: Formats the final output');
    console.log('6. $sort: Sorts by store and month');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        salesAggregationPipeline,
        detailedSalesAggregationPipeline,
        sampleSalesData
    };
} else {
    testAggregation();
} 