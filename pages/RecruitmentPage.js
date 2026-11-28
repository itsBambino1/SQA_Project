class RecruitmentPage {
    constructor(page) {
        this.page = page;

        this.candidatesHeading = page.getByRole('heading', {
            name: 'Candidates'
        });

        this.addButton = page.getByRole('button', {
            name: 'Add'
        });

        this.searchButton = page.getByRole('button', {
            name: 'Search'
        });

        this.candidateNameField = page.getByPlaceholder(
            'Type for hints...'
        ).first();
    }

    async verifyCandidatesPage() {
        await this.candidatesHeading.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.candidateNameField.waitFor({
            state: 'visible',
            timeout: 15000
        });
    }
}

module.exports = RecruitmentPage;