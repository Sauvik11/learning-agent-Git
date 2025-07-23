from langchain_community.vectorstores.faiss import FAISS
from langchain_openai import OpenAIEmbeddings 
from langchain_core.documents import Document

def create_vector_store(chunks, persist_path="faiss_index"):
    embeddings = OpenAIEmbeddings()
    vectorstore = FAISS.from_documents(documents=chunks, embedding=embeddings)
    vectorstore.save_local(persist_path)
    return vectorstore
