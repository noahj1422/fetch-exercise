function apiComponent() {
    return {
        randomQuote: '',
        foxImage: '',
        loadingRandomQuote: true,
        loadingFox: true,
        error: '',
        
        async init() {
            console.log('Website loaded successfully!');
            await this.fetchRandomQuote();
            await this.fetchFoxImage();
        },
        
        async fetchRandomQuote() {
            try {
                this.loadingRandomQuote = true;
                const response = await fetch('https://dummyjson.com/quotes/random');
                const data = await response.json();
                const quote = data.quote;
                const author = data.author;
                this.randomQuote = `"${quote}" — ${author}`;
                this.error = '';
            } catch (error) {
                console.error('Error fetching random quote:', error);
                this.error = 'Failed to load random quote';
            } finally {
                this.loadingRandomQuote = false;
            }
        },
        
        async fetchFoxImage() {
            try {
                this.loadingFox = true;
                const response = await fetch('https://randomfox.ca/floof');
                const data = await response.json();
                this.foxImage = data.image;
                this.error = '';
            } catch (error) {
                console.error('Error fetching fox image:', error);
                this.error = 'Failed to load fox image';
            } finally {
                this.loadingFox = false;
            }
        }
    };
}