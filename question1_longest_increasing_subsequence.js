function lengthOfLIS(nums) {
    if (!Array.isArray(nums)) {
        throw new Error('Input must be an array');
    }
    
    if (nums.length === 0) {
        return 0;
    }
    
    if (nums.length === 1) {
        return 1;
    }
    
    for (let i = 0; i < nums.length; i++) {
        if (typeof nums[i] !== 'number' || !Number.isInteger(nums[i])) {
            throw new Error('All elements must be integers');
        }
    }
    
    const tails = [];
    
    for (const num of nums) {
        let left = 0;
        let right = tails.length;
        
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        
        if (left === tails.length) {
            tails.push(num);
        } else {
            tails[left] = num;
        }
    }
    
    return tails.length;
}

function getLongestIncreasingSubsequence(nums) {
    if (!Array.isArray(nums) || nums.length === 0) {
        return [];
    }
    
    const n = nums.length;
    const dp = new Array(n).fill(1);
    const prev = new Array(n).fill(-1);
    
    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[i] > nums[j] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j;
            }
        }
    }
    
    let maxIndex = 0;
    for (let i = 1; i < n; i++) {
        if (dp[i] > dp[maxIndex]) {
            maxIndex = i;
        }
    }
    
    const subsequence = [];
    let current = maxIndex;
    while (current !== -1) {
        subsequence.unshift(nums[current]);
        current = prev[current];
    }
    
    return subsequence;
}

function runTests() {
    console.log('=== Question 1: Longest Increasing Subsequence ===\n');
    
    const testCases = [
        {
            input: [10, 9, 2, 5, 3, 7, 101, 18],
            expected: 4,
            description: 'Example case'
        },
        {
            input: [1, 2, 3, 4, 5],
            expected: 5,
            description: 'Strictly increasing array'
        },
        {
            input: [5, 4, 3, 2, 1],
            expected: 1,
            description: 'Strictly decreasing array'
        },
        {
            input: [1],
            expected: 1,
            description: 'Single element'
        },
        {
            input: [],
            expected: 0,
            description: 'Empty array'
        },
        {
            input: [1, 1, 1, 1],
            expected: 1,
            description: 'All same elements'
        }
    ];
    
    testCases.forEach((testCase, index) => {
        try {
            const result = lengthOfLIS(testCase.input);
            const subsequence = getLongestIncreasingSubsequence(testCase.input);
            const passed = result === testCase.expected;
            
            console.log(`Test ${index + 1}: ${testCase.description}`);
            console.log(`Input: [${testCase.input.join(', ')}]`);
            console.log(`Expected Length: ${testCase.expected}`);
            console.log(`Actual Length: ${result}`);
            console.log(`Longest Subsequence: [${subsequence.join(', ')}]`);
            console.log(`Status: ${passed ? ' PASSED' : 'FAILED'}`);
            console.log('---');
        } catch (error) {
            console.log(`Test ${index + 1}: ${testCase.description}`);
            console.log(`Error: ${error.message}`);
            console.log('---');
        }
    });
    
    console.log('Error Handling Tests:');
    
    try {
        lengthOfLIS(null);
        console.log('FAILED: Should throw error for null input');
    } catch (error) {
        console.log(' PASSED: Correctly throws error for null input');
    }
    
    try {
        lengthOfLIS([1, 2, '3', 4]);
        console.log('FAILED: Should throw error for non-integer elements');
    } catch (error) {
        console.log(' PASSED: Correctly throws error for non-integer elements');
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { lengthOfLIS, getLongestIncreasingSubsequence };
} else {
    runTests();
} 