/**
 * ImbutoFresh Airtable API Integration
 * 
 * INSTRUCTIONS:
 * 1. Go to Airtable.com -> Account -> Developer Hub.
 * 2. Create a "Personal Access Token" (PAT) with scopes: data.records:read, data.records:write.
 * 3. Copy your Base ID from the Airtable API documentation (Help -> API Documentation).
 * 4. Replace the values below.
 */

const AIRTABLE_CONFIG = {
    PAT: 'YOUR_PERSONAL_ACCESS_TOKEN_HERE',
    BASE_ID: 'YOUR_BASE_ID_HERE'
};

/**
 * Common function to submit a form to Airtable
 * @param {string} tableName - The name of the Airtable table
 * @param {Object} data - The data object to submit
 * @returns {Promise}
 */
async function submitToAirtable(tableName, data) {
    const url = `https://api.airtable.com/v0/${AIRTABLE_CONFIG.BASE_ID}/${tableName}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${AIRTABLE_CONFIG.PAT}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            records: [
                {
                    fields: data
                }
            ]
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error.message || 'Failed to submit to Airtable');
    }

    return response.json();
}

/**
 * Fetch records from an Airtable table
 * @param {string} tableName - The name of the table
 * @param {string} filterByFormula - Optional Airtable formula for filtering
 * @returns {Promise<Array>}
 */
async function fetchFromAirtable(tableName, filterByFormula = '') {
    let url = `https://api.airtable.com/v0/${AIRTABLE_CONFIG.BASE_ID}/${tableName}`;
    if (filterByFormula) {
        url += `?filterByFormula=${encodeURIComponent(filterByFormula)}`;
    }

    const response = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${AIRTABLE_CONFIG.PAT}`
        }
    });

    if (!response.ok) {
        throw new Error('Failed to fetch data from Airtable');
    }

    const data = await response.json();
    return data.records;
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { submitToAirtable, fetchFromAirtable };
}
