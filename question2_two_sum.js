function twoSum(nums, target) {
    if (!Array.isArray(nums)) {
        throw new Error('nums must be an array');
    }
    
    if (typeof target !== 'number' || !Number.isInteger(target)) {
        throw new Error('target must be an integer');
    }
    
    if (nums.length < 2) {
        throw new Error('nums array must contain at least 2 elements');
    }
    
    for (let i = 0; i < nums.length; i++) {
        if (typeof nums[i] !== 'number' || !Number.isInteger(nums[i])) {
            throw new Error('All elements in nums must be integers');
        }
    }
    
    const numMap = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (numMap.has(complement)) {
            return [numMap.get(complement), i];
        }
        
        numMap.set(nums[i], i);
    }
    
    throw new Error('No solution found');
}

function twoSumObject(nums, target) {
    if (!Array.isArray(nums)) {
        throw new Error('nums must be an array');
    }
    
    if (typeof target !== 'number' || !Number.isInteger(target)) {
        throw new Error('target must be an integer');
    }
    
    if (nums.length < 2) {
        throw new Error('nums array must contain at least 2 elements');
    }
    
    for (let i = 0; i < nums.length; i++) {
        if (typeof nums[i] !== 'number' || !Number.isInteger(nums[i])) {
            throw new Error('All elements in nums must be integers');
        }
    }
    
    const numObj = {};
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (complement in numObj) {
            return [numObj[complement], i];
        }
        
        numObj[nums[i]] = i;
    }
    
    throw new Error('No solution found');
}

function runTests() {
    console.log('=== Question 2: Two Sum ===\n');
    
    const testCases = [
        {
            nums: [2, 7, 11, 15],
            target: 9,
            expected: [0, 1],
            description: 'Example case'
        },
        {
            nums: [3, 2, 4],
            target: 6,
            expected: [1, 2],
            description: 'Target in middle'
        },
        {
            nums: [3, 3],
            target: 6,
            expected: [0, 1],
            description: 'Same numbers'
        },
        {
            nums: [1, 5, 8, 10, 13, 15],
            target: 18,
            expected: [2, 5],
            description: 'Larger array'
        },
        {
            nums: [-1, -2, -3, -4, -5],
            target: -8,
            expected: [2, 4],
            description: 'Negative numbers'
        }
    ];
    
    testCases.forEach((testCase, index) => {
        try {
            const result = twoSum(testCase.nums, testCase.target);
            const resultObj = twoSumObject(testCase.nums, testCase.target);
            
            const isValid = result.length === 2 && 
                           testCase.nums[result[0]] + testCase.nums[result[1]] === testCase.target &&
                           result[0] !== result[1];
            
            console.log(`Test ${index + 1}: ${testCase.description}`);
            console.log(`Input: nums = [${testCase.nums.join(', ')}], target = ${testCase.target}`);
            console.log(`Expected: [${testCase.expected.join(', ')}]`);
            console.log(`Result (Map): [${result.join(', ')}]`);
            console.log(`Result (Object): [${resultObj.join(', ')}]`);
            console.log(`Sum: ${testCase.nums[result[0]]} + ${testCase.nums[result[1]]} = ${testCase.nums[result[0]] + testCase.nums[result[1]]}`);
            console.log(`Status: ${isValid ? '✅ PASSED' : '❌ FAILED'}`);
            console.log('---');
        } catch (error) {
            console.log(`Test ${index + 1}: ${testCase.description}`);
            console.log(`Error: ${error.message}`);
            console.log('---');
        }
    });
    
    console.log('Error Handling Tests:');
    
    const errorTests = [
        {
            name: 'Null nums array',
            test: () => twoSum(null, 9)
        },
        {
            name: 'Invalid target type',
            test: () => twoSum([2, 7, 11, 15], '9')
        },
        {
            name: 'Array with less than 2 elements',
            test: () => twoSum([1], 2)
        },
        {
            name: 'Array with non-integer elements',
            test: () => twoSum([1, 2, '3', 4], 7)
        }
    ];
    
    errorTests.forEach((errorTest, index) => {
        try {
            errorTest.test();
            console.log(` FAILED: ${errorTest.name} - Should throw error`);
        } catch (error) {
            console.log(` PASSED: ${errorTest.name} - Correctly throws error`);
        }
    });
}

function performanceTest() {
    console.log('\n=== Performance Test ===');
    
    const largeArray = Array.from({length: 100000}, (_, i) => i);
    const target = 199998;
    
    console.time('Map implementation');
    const result1 = twoSum(largeArray, target);
    console.timeEnd('Map implementation');
    
    console.time('Object implementation');
    const result2 = twoSumObject(largeArray, target);
    console.timeEnd('Object implementation');
    
    console.log(`Large array result: [${result1.join(', ')}]`);
    console.log(`Sum: ${largeArray[result1[0]]} + ${largeArray[result1[1]]} = ${largeArray[result1[0]] + largeArray[result1[1]]}`);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { twoSum, twoSumObject };
} else {
    runTests();
    performanceTest();
} 