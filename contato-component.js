/**
 * Componente de Contato e Redes - Mateus Sposito
 * Injeta a seção de contato separando claramente "Onde Comprar" e "Acompanhe nas Redes".
 */
function renderContato() {
    const contatoContainer = document.getElementById('contato-placeholder');
    
    if (contatoContainer) {
        contatoContainer.innerHTML = `
            <!-- Contact Section -->
            <section id="contato" class="mb-16">
                <div class="card p-8 md:p-10 text-center">
                    <h2 class="section-title mb-10">Entre em Contato</h2>
                    <p class="text-lg text-gray-700 leading-relaxed mb-8">
                        Para encomendas personalizadas ou dúvidas, entre em contato diretamente. Se deseja adquirir uma peça pronta ou acompanhar o processo de criação, acesse nossos canais abaixo.
                    </p>
                    
                    <!-- E-MAIL BUTTON -->
                    <div class="mb-12">
                        <a href="mailto:mateus@sposito.art.br" class="bg-blue-800 hover:bg-blue-900 text-white font-bold py-3 px-10 rounded-full transition-all duration-300 shadow-md inline-block transform hover:-translate-y-1">
                            Enviar E-mail
                        </a>
                    </div>

                    <!-- ONDE COMPRAR (Lojas em destaque) -->
                    <div class="border-t border-gray-100 pt-8 mb-10">
                        <h3 class="text-xl font-bold text-gray-800 mb-6">Onde Comprar</h3>
                        <div class="flex flex-wrap justify-center items-center gap-4">
                            
                            <!-- Loja Própria (Destaque Principal) -->
                            <a href="https://spositoart.lojavirtualnuvem.com.br" 
                               target="_blank" 
                               class="bg-blue-900 hover:bg-blue-950 text-white font-bold py-3.5 px-8 rounded-full transition-all duration-300 shadow-lg w-full sm:w-auto flex items-center justify-center space-x-2 transform hover:-translate-y-1 border-2 border-yellow-400">
                                <svg class="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                                <span>Loja Oficial</span>
                            </a>

                            <!-- Mercado Livre -->
                            <a href="https://lista.mercadolivre.com.br/_CustId_3092494021" 
                               target="_blank" 
                               class="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3.5 px-8 rounded-full transition-all duration-300 shadow-md w-full sm:w-auto transform hover:-translate-y-1">
                                Mercado Livre
                            </a>

                            <!-- Amazon -->
                            <a href="https://www.amazon.com.br/shops/SpositoArt" 
                               target="_blank" 
                               class="bg-gray-900 hover:bg-black text-white font-bold py-3.5 px-8 rounded-full transition-all duration-300 shadow-md w-full sm:w-auto transform hover:-translate-y-1">
                                Amazon
                            </a>
                        </div>
                    </div>

                    <!-- REDES SOCIAIS (Botões mais compactos) -->
                    <div class="border-t border-gray-100 pt-8">
                        <h3 class="text-lg font-bold text-gray-700 mb-5">Acompanhe nas Redes</h3>
                        <div class="flex flex-wrap justify-center items-center gap-3">
                            
                            <!-- YouTube -->
                            <a href="https://www.youtube.com/@SpositoArtBr" 
                               target="_blank" 
                               class="bg-[#FF0000] hover:bg-[#CC0000] text-white font-semibold py-2.5 px-6 rounded-full transition-all duration-300 shadow-sm flex items-center justify-center space-x-2 transform hover:-translate-y-1 text-sm">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                                <span>YouTube</span>
                            </a>

                            <!-- Instagram -->
                            <a href="https://www.instagram.com/sposito.art.br" 
                               target="_blank" 
                               class="bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 text-white font-semibold py-2.5 px-6 rounded-full transition-all duration-300 shadow-sm flex items-center justify-center space-x-2 transform hover:-translate-y-1 text-sm">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                <span>Instagram</span>
                            </a>

                            <!-- Facebook -->
                            <a href="https://www.facebook.com/profile.php?id=61558753411464" 
                               target="_blank" 
                               class="bg-[#1877F2] hover:bg-[#166fe5] text-white font-semibold py-2.5 px-6 rounded-full transition-all duration-300 shadow-sm flex items-center justify-center space-x-2 transform hover:-translate-y-1 text-sm">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                <span>Facebook</span>
                            </a>

                            <!-- Pinterest -->
                            <a href="https://br.pinterest.com/SpositoArtBr" 
                               target="_blank" 
                               class="bg-[#E60023] hover:bg-[#ad081b] text-white font-semibold py-2.5 px-6 rounded-full transition-all duration-300 shadow-sm flex items-center justify-center space-x-2 transform hover:-translate-y-1 text-sm">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>
                                <span>Pinterest</span>
                            </a>

                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}

// Inicialização
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderContato);
} else {
    renderContato();
}
